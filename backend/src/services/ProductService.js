import mongoose from "mongoose";
import ProductRepository from "../repositories/ProductRepository.js";
import UploadService from "./UploadService.js";
import APIFilters from "../utils/apiFilters.js";
import Product from "../models/product.js";
import Category from "../models/category.js";

export class ProductService {
  async resolveCategoryIds(categoryParam) {
    if (!categoryParam) return [];
    const rawTokens = String(categoryParam).split(',').map(s => s.trim()).filter(Boolean);
    if (rawTokens.length === 0) return [];

    const objectIds = [];
    const names = [];
    for (const token of rawTokens) {
      if (mongoose.Types.ObjectId.isValid(token) && String(new mongoose.Types.ObjectId(token)) === token) {
        objectIds.push(new mongoose.Types.ObjectId(token));
      } else {
        names.push(token);
      }
    }

    const orClauses = [];
    if (objectIds.length > 0) orClauses.push({ _id: { $in: objectIds } });
    if (names.length > 0) {
      orClauses.push({ name: { $in: names.map(n => new RegExp(`^${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i')) } });
    }

    if (orClauses.length === 0) return [];

    const matchedCats = await Category.find({ $or: orClauses }).select('_id parentCategory').lean();
    if (!matchedCats.length) return [];

    const matchedIds = matchedCats.map(c => c._id);

    // Find any child subcategories that have these categories as parentCategory
    const childCats = await Category.find({ parentCategory: { $in: matchedIds } }).select('_id').lean();
    const allIds = new Set([...matchedIds.map(String), ...childCats.map(c => String(c._id))]);

    return Array.from(allIds).map(id => new mongoose.Types.ObjectId(id));
  }

  sanitizeFeatures(features) {
    if (!Array.isArray(features)) return [];
    const seen = new Set();
    return features
      .map(f => (typeof f === "string" ? f.trim() : ""))
      .filter(f => {
        if (!f || f.length > 120 || seen.has(f.toLowerCase())) return false;
        seen.add(f.toLowerCase());
        return true;
      });
  }

  async getProducts(queryStr) {
    const resPerPage = Number(queryStr.limit) || 1000;

    // Resolve category names and IDs including subcategories
    if (queryStr.category) {
      const resolvedCategoryIds = await this.resolveCategoryIds(queryStr.category);
      if (resolvedCategoryIds.length > 0) {
        queryStr.categoryIds = resolvedCategoryIds;
      }
    }

    // If there is a search keyword, find matching categories first
    if (queryStr.keyword) {
      const regex = new RegExp(queryStr.keyword.trim(), 'i');
      const matchedCategories = await Category.find({ name: { $regex: regex } }).select('_id').lean();
      if (matchedCategories.length > 0) {
        queryStr.matchedCategories = matchedCategories.map(c => c._id);
      }
    }

    // Build count and data queries
    const countBaseQuery = Product.find({ status: "published" });
    const countApiFilters = new APIFilters(countBaseQuery, queryStr)
      .search()
      .filters();

    const baseQuery = Product.find({ status: "published" });
    const apiFilters = new APIFilters(baseQuery, queryStr)
      .search()
      .filters()
      .sort()
      .pagination(resPerPage);

    // Run count, paginated list, and total published count in parallel
    const [filteredProductsCount, products, totalProducts] = await Promise.all([
      countApiFilters.query.countDocuments(),
      apiFilters.query
        .select("name productCode price description images video category ratings stock variants sizes numOfReviews homeSection features status")
        .populate({
          path: "category",
          select: "name parentCategory",
          populate: {
            path: "parentCategory",
            select: "name"
          }
        })
        .lean(),
      Product.countDocuments({ status: "published" })
    ]);

    products.forEach(p => { if (!p.features) p.features = []; });

    return {
      products,
      count: products.length,
      filteredProductsCount,
      totalProducts
    };
  }

  async getProductFacets(queryStr) {
    // Resolve category names and IDs including subcategories
    if (queryStr.category) {
      const resolvedCategoryIds = await this.resolveCategoryIds(queryStr.category);
      if (resolvedCategoryIds.length > 0) {
        queryStr.categoryIds = resolvedCategoryIds;
      }
    }

    if (queryStr.keyword) {
      const regex = new RegExp(queryStr.keyword.trim(), 'i');
      const matchedCategories = await Category.find({ name: { $regex: regex } }).select('_id').lean();
      if (matchedCategories.length > 0) {
        queryStr.matchedCategories = matchedCategories.map(c => c._id);
      }
    }

    // Build the query using APIFilters but WITHOUT pagination and sorting
    const baseQuery = Product.find({ status: "published" });
    const apiFilters = new APIFilters(baseQuery, queryStr).search().filters();
    
    // Get the exact match object used by mongoose
    const matchStage = apiFilters.query.getQuery();

    const facets = await Product.aggregate([
      { $match: matchStage },
      {
        $facet: {
          total: [
            { $count: "count" }
          ],
          categories: [
            { $match: { category: { $ne: null } } },
            { $group: { _id: "$category", count: { $sum: 1 } } }
          ],
          materials: [
            { $match: { material: { $ne: null, $ne: "" } } },
            { $group: { _id: "$material", count: { $sum: 1 } } }
          ],
          stoneTypes: [
            { $match: { stoneType: { $ne: null, $ne: "" } } },
            { $group: { _id: "$stoneType", count: { $sum: 1 } } }
          ],
          colors: [
            {
              $project: {
                colorList: {
                  $setUnion: [
                    { $cond: [{ $and: ["$color", { $ne: ["$color", ""] }] }, ["$color"], []] },
                    { $cond: [{ $and: ["$metalColor", { $ne: ["$metalColor", ""] }] }, ["$metalColor"], []] },
                    { $ifNull: ["$variants.colorName", []] }
                  ]
                }
              }
            },
            { $unwind: "$colorList" },
            { $match: { colorList: { $ne: null, $ne: "" } } },
            { $group: { _id: "$colorList", count: { $sum: 1 } } }
          ],
          sizes: [
            {
              $project: {
                sizeList: {
                  $setUnion: [
                    { $ifNull: ["$sizes.size", []] },
                    {
                      $reduce: {
                        input: { $ifNull: ["$variants.sizes", []] },
                        initialValue: [],
                        in: { $setUnion: ["$$value", { $ifNull: ["$$this.size", []] }] }
                      }
                    }
                  ]
                }
              }
            },
            { $unwind: "$sizeList" },
            { $match: { sizeList: { $ne: null, $ne: "" } } },
            { $group: { _id: "$sizeList", count: { $sum: 1 } } }
          ],
          prices: [
            {
              $bucket: {
                groupBy: "$price",
                boundaries: [0, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 15000],
                default: "15000+"
              }
            }
          ],
          minMaxPrice: [
            {
              $group: {
                _id: null,
                minPrice: { $min: "$price" },
                maxPrice: { $max: "$price" }
              }
            }
          ],
          inStock: [
            { $match: { stock: { $gt: 0 } } },
            { $count: "count" }
          ]
        }
      }
    ]);

    const result = facets[0] || {};
    return {
      ...result,
      totalMatched: result.total?.[0]?.count || 0,
      inStockCount: result.inStock?.[0]?.count || 0,
      minPrice: result.minMaxPrice?.[0]?.minPrice ?? 0,
      maxPrice: result.minMaxPrice?.[0]?.maxPrice ?? 10000
    };
  }

  async getAdminProducts() {
    const products = await ProductRepository.find({}, {
      populate: { 
        path: "category", 
        select: "name parentCategory",
        populate: {
          path: "parentCategory",
          select: "name"
        }
      },
      lean: true
    });
    products.forEach(p => { if (!p.features) p.features = []; });
    return products;
  }


  async getProductById(id) {
    const product = await ProductRepository.findById(id, {
      populate: [
        { 
          path: "category", 
          select: "name parentCategory",
          populate: {
            path: "parentCategory",
            select: "name"
          }
        },
        { path: "reviews.user", select: "name" }
      ],
      lean: true
    });

    if (!product || product.status !== "published") {
      throw new Error("Product not found");
    }

    if (!product.features) product.features = [];
    return product;
  }

  async _processMediaArray(mediaArray, type = "image") {
    if (!mediaArray || !Array.isArray(mediaArray)) return [];
    const uploadPromises = mediaArray.map(async (media) => {
      if (typeof media === "string" && media.startsWith(`data:${type}`)) {
        const res = await UploadService.uploadMedia(media, { type, folder: "milaya/products" });
        return { public_id: res.public_id, url: res.url };
      }
      if (typeof media === "object" && media.public_id && media.url) {
        return { public_id: media.public_id, url: media.url };
      }
      return null;
    });
    const results = await Promise.all(uploadPromises);
    return results.filter(Boolean);
  }

  async createProduct(productData, userId) {
    productData.user = userId;
    productData.status = productData.status || "draft";
    if (productData.features) {
      productData.features = this.sanitizeFeatures(productData.features);
    }
    
    productData.images = await this._processMediaArray(productData.images, "image");
    productData.videos = await this._processMediaArray(productData.videos, "video");
    
    if (productData.variants && Array.isArray(productData.variants)) {
      for (const variant of productData.variants) {
        variant.images = await this._processMediaArray(variant.images, "image");
        variant.videos = await this._processMediaArray(variant.videos, "video");
      }
    }

    return ProductRepository.create(productData);
  }

  async updateProduct(id, updateData) {
    const product = await ProductRepository.findById(id);
    if (!product) {
      throw new Error("Product not found");
    }

    if (updateData.status !== undefined) {
      updateData.status = updateData.status || "draft";
    }

    const { images, videos, variants } = updateData;

    // Process Root Images
    if (images !== undefined) {
      const uploadedImages = Array.isArray(images) ? images : [images];
      const existingPublicIdsToKeep = uploadedImages
        .filter(img => typeof img === "object" && img.public_id)
        .map(img => img.public_id);

      await Promise.all(
        product.images.map(img => {
          if (img.public_id && !existingPublicIdsToKeep.includes(img.public_id)) {
            return UploadService.deleteMedia(img.public_id, "image").catch(err =>
              console.error("GridFS delete image failed:", err.message)
            );
          }
          return Promise.resolve();
        })
      );
      updateData.images = await this._processMediaArray(uploadedImages, "image");
    }

    // Process Root Videos
    if (videos !== undefined) {
      const uploadedVideos = Array.isArray(videos) ? videos : [videos];
      const existingPublicIdsToKeep = uploadedVideos
        .filter(vid => typeof vid === "object" && vid.public_id)
        .map(vid => vid.public_id);

      await Promise.all(
        product.videos.map(vid => {
          if (vid.public_id && !existingPublicIdsToKeep.includes(vid.public_id)) {
            return UploadService.deleteMedia(vid.public_id, "video").catch(err =>
              console.error("GridFS delete video failed:", err.message)
            );
          }
          return Promise.resolve();
        })
      );
      updateData.videos = await this._processMediaArray(uploadedVideos, "video");
    }
    
    // Process Variants Images/Videos
    if (variants !== undefined && Array.isArray(variants)) {
      // NOTE: We don't automatically delete old variant images from GridFS here 
      // because tracking nested public_ids for deletions can be complex. 
      // They are just overwritten in DB and uploaded if new.
      for (const variant of variants) {
        variant.images = await this._processMediaArray(variant.images, "image");
        variant.videos = await this._processMediaArray(variant.videos, "video");
      }
      updateData.variants = variants;
    }

    if (updateData.features !== undefined) {
      updateData.features = this.sanitizeFeatures(updateData.features);
    }

    return ProductRepository.updateById(id, updateData, { new: true });
  }

  async deleteProduct(id) {
    const product = await ProductRepository.findById(id);
    if (!product) {
      throw new Error("Product not found");
    }

    // Delete media assets
    await Promise.all(
      product.images.map(img =>
        UploadService.deleteMedia(img.public_id, "image").catch(err =>
          console.error("Failed to delete product image:", err.message)
        )
      )
    );

    await Promise.all(
      product.videos.map(vid =>
        UploadService.deleteMedia(vid.public_id, "video").catch(err =>
          console.error("Failed to delete product video:", err.message)
        )
      )
    );

    return ProductRepository.deleteById(id);
  }

  // --- REVIEWS ---
  async addProductReview(productId, { rating, comment }, userId) {
    const product = await ProductRepository.findById(productId);
    if (!product) {
      throw new Error("Product not found");
    }

    const review = {
      user: userId,
      rating: Number(rating),
      comment
    };

    const isReviewed = product.reviews.find(
      r => r.user.toString() === userId.toString()
    );

    if (isReviewed) {
      product.reviews.forEach(r => {
        if (r.user.toString() === userId.toString()) {
          r.comment = comment;
          r.rating = Number(rating);
        }
      });
    } else {
      product.reviews.push(review);
      product.numOfReviews = product.reviews.length;
    }

    // Recalculate average rating
    product.ratings =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    return product;
  }

  async getProductReviews(productId) {
    const product = await ProductRepository.findById(productId);
    if (!product) {
      throw new Error("Product not found");
    }
    return product.reviews;
  }

  async deleteProductReview(productId, reviewId) {
    const product = await ProductRepository.findById(productId);
    if (!product) {
      throw new Error("Product not found");
    }

    const reviews = product.reviews.filter(
      r => r._id.toString() !== reviewId.toString()
    );

    const numOfReviews = reviews.length;

    const ratings =
      numOfReviews === 0
        ? 0
        : reviews.reduce((acc, item) => item.rating + acc, 0) / numOfReviews;

    return ProductRepository.updateById(
      productId,
      {
        reviews,
        ratings,
        numOfReviews
      },
      { new: true }
    );
  }

  // --- VISUAL SEARCH (EMBEDDING SIMILARITY) ---
  async visualSearch(embedding) {
    if (!embedding || !Array.isArray(embedding)) {
      throw new Error("Valid visual embedding array is required");
    }

    const products = await ProductRepository.findWithVisualEmbeddings();
    if (!products || products.length === 0) {
      return [];
    }

    const scoredProducts = products.map(product => {
      const score = this.calculateCosineSimilarity(embedding, product.visualEmbedding);
      delete product.visualEmbedding; // remove large array
      return { ...product, similarityScore: score };
    });

    // Sort descending similarity and return top 10
    return scoredProducts
      .sort((a, b) => b.similarityScore - a.similarityScore)
      .slice(0, 10);
  }

  calculateCosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }
}

export default new ProductService();
