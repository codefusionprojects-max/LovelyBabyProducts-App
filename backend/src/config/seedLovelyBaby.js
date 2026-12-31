/**
 * Seeds the Lovely Baby Products catalogue into the configured MongoDB database.
 *
 * Usage: npm run seed (from /backend)
 * Safe to re-run: categories, products, users and reviews are upserted.
 */
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Category from "../models/category.js";
import Product from "../models/product.js";
import Review from "../models/Review.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@lovelybaby.in";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "LovelyBaby@123";

const categoriesSeed = [
  {
    name: "Baby Tricycles",
    description: "Colourful first tricycles made for little riders and their everyday adventures.",
    image: { public_id: "lovelybaby/categories/tricycle", url: "/media/tricycle.jpg" },
  },
  {
    name: "Baby Cradles",
    description: "Gentle, airy cradles that keep naps peaceful at home and on the move.",
    image: { public_id: "lovelybaby/categories/cradle", url: "/media/cradle.jpg" },
  },
  {
    name: "Kids Ride-Ons",
    description: "Playful ride-on cars and cruisers inspired by classic racing fun.",
    image: { public_id: "lovelybaby/categories/ride-on", url: "/media/ride-on.jpg" },
  },
];

const productsSeed = [
  {
    productCode: "LBP-TRI-001",
    name: "Petal Pedal Tricycle",
    categoryName: "Baby Tricycles",
    price: 2499,
    comparePrice: 2999,
    stock: 24,
    homeSection: "Best Seller",
    images: [{ public_id: "lovelybaby/products/tricycle", url: "/media/tricycle.jpg" }],
    description:
      "A rose-pink tricycle designed for little riders and their first adventures, with a comfortable seat, parent-friendly push handle and sturdy wheels.",
    moreDetails:
      "Recommended for ages 2–5 years. Sturdy steel frame with anti-slip pedals, a wide comfortable saddle and a rear storage basket for everyday outings.",
    features: [
      "Rose-pink frame with soft grip handlebars",
      "Parent push handle for early rides",
      "Anti-slip pedals and sturdy wheels",
      "Rear storage basket for little treasures",
    ],
    sizes: [
      { size: "Standard", price: 2499, comparePrice: 2999, stock: 24, sku: "LBP-TRI-001-STD" },
    ],
  },
  {
    productCode: "LBP-CRA-001",
    name: "Cloud Nest Baby Cradle",
    categoryName: "Baby Cradles",
    price: 3999,
    comparePrice: 0,
    stock: 15,
    homeSection: "Trending Product",
    images: [{ public_id: "lovelybaby/products/cradle", url: "/media/cradle.jpg" }],
    description:
      "An airy cradle with soft blue tones and a natural wood look, thoughtfully made for peaceful naps and gentle rocking.",
    moreDetails:
      "Recommended for newborns up to 12 months. Smooth natural-finish frame with a breathable mesh side panel and a gentle lockable rocking motion.",
    features: [
      "Breathable mesh side panels",
      "Natural wood-look finish",
      "Gentle lockable rocking motion",
      "Soft, washable mattress cover",
    ],
    sizes: [{ size: "Standard", price: 3999, comparePrice: 0, stock: 15, sku: "LBP-CRA-001-STD" }],
  },
  {
    productCode: "LBP-RID-001",
    name: "Sunny Cruiser Ride-On",
    categoryName: "Kids Ride-Ons",
    price: 2799,
    comparePrice: 3299,
    stock: 30,
    homeSection: "Best Seller",
    images: [{ public_id: "lovelybaby/products/ride-on", url: "/media/ride-on.jpg" }],
    description:
      "A sunshine-yellow ride-on inspired by classic racing cars, built for zooming around the house, garden and beyond.",
    moreDetails:
      "Recommended for ages 3–6 years. Foot-to-floor ride-on with a chunky steering wheel, contoured seat and smooth-rolling wheels for indoor and outdoor play.",
    features: [
      "Sunshine-yellow racing-inspired body",
      "Chunky easy-grip steering wheel",
      "Smooth-rolling wheels for indoors and outdoors",
      "Contoured seat for a comfortable ride",
    ],
    sizes: [
      { size: "Standard", price: 2799, comparePrice: 3299, stock: 30, sku: "LBP-RID-001-STD" },
    ],
  },
  {
    productCode: "LBP-TRI-002",
    name: "Sage Stroll Tricycle",
    categoryName: "Baby Tricycles",
    price: 2699,
    comparePrice: 0,
    stock: 12,
    homeSection: "New Arrival",
    images: [{ public_id: "lovelybaby/products/sage", url: "/media/sage.jpg" }],
    description:
      "A sage-green tricycle that adds a little colour to everyday outings, with a comfy seat and easy-to-reach pedals.",
    moreDetails:
      "Recommended for ages 2–5 years. A fresh sage-green finish on our classic tricycle frame with a padded seat and a handy parent push bar.",
    features: [
      "Fresh sage-green finish",
      "Padded saddle for comfortable rides",
      "Parent push bar for longer outings",
      "Easy-to-reach pedals",
    ],
    sizes: [{ size: "Standard", price: 2699, comparePrice: 0, stock: 12, sku: "LBP-TRI-002-STD" }],
  },
];

const reviewers = [
  { name: "Ananya Mehta", email: "ananya.demo@lovelybaby.in" },
  { name: "Rohan Kulkarni", email: "rohan.demo@lovelybaby.in" },
  { name: "Sneha Patil", email: "sneha.demo@lovelybaby.in" },
  { name: "Kabir Sharma", email: "kabir.demo@lovelybaby.in" },
];

const reviewsSeed = [
  {
    productCode: "LBP-TRI-001",
    reviews: [
      { email: "ananya.demo@lovelybaby.in", rating: 5, comment: "Lovely finish and my little one loves the basket at the back." },
      { email: "rohan.demo@lovelybaby.in", rating: 5, comment: "Sturdy build and easy to assemble. Great first tricycle." },
      { email: "sneha.demo@lovelybaby.in", rating: 4, comment: "Beautiful colour and comfortable seat. Delivery was quick." },
      { email: "kabir.demo@lovelybaby.in", rating: 5, comment: "The push handle makes evening walks so easy." },
    ],
  },
  {
    productCode: "LBP-CRA-001",
    reviews: [
      { email: "ananya.demo@lovelybaby.in", rating: 5, comment: "Airy, gentle and beautifully finished. Naps are peaceful again." },
      { email: "sneha.demo@lovelybaby.in", rating: 5, comment: "The mesh side panel keeps it cool and the rocking is so smooth." },
      { email: "kabir.demo@lovelybaby.in", rating: 5, comment: "Looks wonderful in the nursery and feels very safe." },
    ],
  },
  {
    productCode: "LBP-RID-001",
    reviews: [
      { email: "rohan.demo@lovelybaby.in", rating: 5, comment: "Bright, fun and surprisingly solid. Big hit with my nephew." },
      { email: "ananya.demo@lovelybaby.in", rating: 4, comment: "Great for indoor play. Wheels roll smoothly on tiles." },
      { email: "sneha.demo@lovelybaby.in", rating: 5, comment: "The racing car look is adorable and it is easy to steer." },
    ],
  },
  {
    productCode: "LBP-TRI-002",
    reviews: [
      { email: "kabir.demo@lovelybaby.in", rating: 5, comment: "The sage green is even nicer in person. Very happy with it." },
      { email: "ananya.demo@lovelybaby.in", rating: 5, comment: "Comfortable seat and smooth ride. Our new favourite outing buddy." },
      { email: "rohan.demo@lovelybaby.in", rating: 4, comment: "Well made and easy for little legs to pedal." },
    ],
  },
];

async function upsertUser({ name, email, password, role }) {
  let user = await User.findOne({ email });
  if (user) {
    if (role === "admin" && user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }
    return user;
  }
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  user = await User.create({ name, email, password: hashedPassword, role, isVerified: true });
  return user;
}

async function seed() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not set in backend/.env");
  }

  await mongoose.connect(process.env.MONGODB_URI, { family: 4 });
  console.log(`Connected to MongoDB: ${mongoose.connection.name}`);

  // 1. Admin user (owning the catalogue)
  const admin = await upsertUser({
    name: "Lovely Baby Admin",
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: "admin",
  });
  console.log(`Admin ready: ${admin.email}`);

  // 2. Demo reviewers
  const reviewerMap = new Map();
  for (const reviewer of reviewers) {
    const user = await upsertUser({
      ...reviewer,
      password: "Customer@123",
      role: "user",
    });
    reviewerMap.set(user.email, user);
  }

  // 3. Categories
  const categoryMap = new Map();
  for (const cat of categoriesSeed) {
    const category = await Category.findOneAndUpdate(
      { name: cat.name },
      { $set: { ...cat, parentCategory: null } },
      { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true }
    );
    categoryMap.set(cat.name, category);
  }
  console.log(`Categories seeded: ${categoryMap.size}`);

  // 4. Products
  const productMap = new Map();
  for (const seedItem of productsSeed) {
    const category = categoryMap.get(seedItem.categoryName);
    const { categoryName, comparePrice, ...rest } = seedItem;

    const product = await Product.findOneAndUpdate(
      { productCode: seedItem.productCode },
      {
        $set: {
          ...rest,
          category: category._id,
          user: admin._id,
          seller: "Lovely Baby Products",
          countryOfOrigin: "India",
          onSale: Boolean(comparePrice && comparePrice > seedItem.price),
          status: "published",
        },
      },
      { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true }
    );
    productMap.set(seedItem.productCode, product);
  }
  console.log(`Products seeded: ${productMap.size}`);

  // 5. Reviews + aggregated ratings
  let reviewCount = 0;
  for (const group of reviewsSeed) {
    const product = productMap.get(group.productCode);
    if (!product) continue;

    for (const item of group.reviews) {
      const user = reviewerMap.get(item.email);
      if (!user) continue;
      await Review.findOneAndUpdate(
        { product: product._id, user: user._id },
        {
          $set: {
            rating: item.rating,
            comment: item.comment,
            status: "Approved",
            isVerifiedPurchase: true,
          },
        },
        { upsert: true, runValidators: true, setDefaultsOnInsert: true }
      );
      reviewCount += 1;
    }

    const approved = await Review.find({ product: product._id, status: "Approved" }).lean();
    const numOfReviews = approved.length;
    const ratings = numOfReviews
      ? Number((approved.reduce((sum, r) => sum + r.rating, 0) / numOfReviews).toFixed(1))
      : 0;

    await Product.updateOne(
      { _id: product._id },
      {
        $set: {
          ratings,
          numOfReviews,
          reviews: approved.map((r) => ({
            user: r.user,
            rating: r.rating,
            comment: r.comment,
          })),
        },
      }
    );
  }
  console.log(`Reviews seeded: ${reviewCount}`);

  console.log("\nSeed complete. Admin login:");
  console.log(`  Email:    ${ADMIN_EMAIL}`);
  console.log(`  Password: ${ADMIN_PASSWORD}`);
  console.log("(Change ADMIN_EMAIL / ADMIN_PASSWORD in backend/.env to customise.)\n");

  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error("Seeding failed:", error);
  try {
    await mongoose.disconnect();
  } catch {
    // ignore disconnect errors
  }
  process.exit(1);
});
