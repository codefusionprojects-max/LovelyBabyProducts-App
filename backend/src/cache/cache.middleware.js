import cacheService from "./cache.service.js";

/**
 * Express middleware for intelligent route response caching
 * @param {number} duration - Cache TTL in seconds (default: 300)
 * @param {Function} [customKeyGenerator] - Optional custom key generator (req) => string
 */
export const cacheMiddleware = (duration = 300, customKeyGenerator = null) => {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== "GET") {
      return next();
    }

    try {
      // Build deterministic cache key with namespace
      const rawKey = customKeyGenerator ? customKeyGenerator(req) : req.originalUrl || req.url;
      const cacheKey = `milaya:api:${rawKey}`;

      const cachedResponse = await cacheService.getCache(cacheKey);

      if (cachedResponse) {
        res.setHeader("X-Cache", "HIT");
        return res.status(200).json(cachedResponse);
      }

      res.setHeader("X-Cache", "MISS");

      // Wrap res.json to capture response body on success
      const originalSend = res.json.bind(res);
      res.json = (body) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          cacheService.setCache(cacheKey, body, duration).catch(() => {});
        }
        return originalSend(body);
      };

      next();
    } catch (err) {
      // If any unexpected error in cache middleware, fail open and continue to route handler
      next();
    }
  };
};

/**
 * Invalidate cache by key prefix
 * @param {string} prefix
 */
export const clearCache = (prefix) => {
  const pattern = prefix.startsWith("milaya:") ? `${prefix}*` : `milaya:*${prefix}*`;
  return cacheService.deleteCacheByPattern(pattern);
};

export default cacheMiddleware;
