import { getRedisClient, isRedisReady } from "./redisClient.js";
import logger from "../utils/logger.js";

// In-memory fallback cache for resilience when Redis is temporarily offline or unconfigured
const memoryFallback = new Map();
const memoryExpiry = new Map();

// Periodic sweep for memory fallback (every 60s)
setInterval(() => {
  const now = Date.now();
  for (const [key, expireAt] of memoryExpiry.entries()) {
    if (expireAt <= now) {
      memoryFallback.delete(key);
      memoryExpiry.delete(key);
    }
  }
}, 60000).unref();

export class CacheService {
  /**
   * Get cached item by key
   * @param {string} key
   * @returns {Promise<any|null>}
   */
  async getCache(key) {
    if (!key) return null;

    if (isRedisReady()) {
      try {
        const client = getRedisClient();
        const data = await client.get(key);
        if (!data) return null;
        return JSON.parse(data);
      } catch (err) {
        logger.warn(`[CacheService] Redis get failed for ${key}: ${err.message}. Checking memory fallback.`);
      }
    }

    // Memory fallback check
    if (memoryFallback.has(key)) {
      const expireAt = memoryExpiry.get(key);
      if (!expireAt || expireAt > Date.now()) {
        return memoryFallback.get(key);
      }
      memoryFallback.delete(key);
      memoryExpiry.delete(key);
    }

    return null;
  }

  /**
   * Set cached item with TTL in seconds
   * @param {string} key
   * @param {any} value
   * @param {number} ttlSeconds - Default 300 seconds (5 mins)
   */
  async setCache(key, value, ttlSeconds = 300) {
    if (!key || value === undefined || value === null) return false;

    const ttl = Number(ttlSeconds) || 300;

    if (isRedisReady()) {
      try {
        const client = getRedisClient();
        const serialized = JSON.stringify(value);
        await client.set(key, serialized, "EX", ttl);
        return true;
      } catch (err) {
        logger.warn(`[CacheService] Redis set failed for ${key}: ${err.message}. Storing in memory fallback.`);
      }
    }

    // Memory fallback set
    memoryFallback.set(key, value);
    memoryExpiry.set(key, Date.now() + ttl * 1000);
    return true;
  }

  /**
   * Delete specific cache key
   * @param {string} key
   */
  async deleteCache(key) {
    if (!key) return false;

    let deleted = false;
    if (isRedisReady()) {
      try {
        const client = getRedisClient();
        await client.del(key);
        deleted = true;
      } catch (err) {
        logger.warn(`[CacheService] Redis delete failed for ${key}: ${err.message}`);
      }
    }

    memoryFallback.delete(key);
    memoryExpiry.delete(key);
    return deleted;
  }

  /**
   * Delete all keys matching a pattern (e.g. "milaya:products:*")
   * Uses non-blocking SCAN stream in Redis
   * @param {string} pattern
   */
  async deleteCacheByPattern(pattern) {
    if (!pattern) return 0;

    let totalDeleted = 0;

    if (isRedisReady()) {
      try {
        const client = getRedisClient();
        const stream = client.scanStream({
          match: pattern,
          count: 100,
        });

        const keysToDelete = [];
        for await (const resultKeys of stream) {
          if (resultKeys.length) {
            keysToDelete.push(...resultKeys);
          }
        }

        if (keysToDelete.length > 0) {
          // Delete in batches of 50 to avoid packet overflow
          for (let i = 0; i < keysToDelete.length; i += 50) {
            const chunk = keysToDelete.slice(i, i + 50);
            await client.del(...chunk);
          }
          totalDeleted = keysToDelete.length;
        }
      } catch (err) {
        logger.warn(`[CacheService] Redis scan/delete pattern failed for ${pattern}: ${err.message}`);
      }
    }

    // Invalidate matching keys in memory fallback as well
    const regexPattern = new RegExp("^" + pattern.replace(/\*/g, ".*"));
    for (const key of memoryFallback.keys()) {
      if (regexPattern.test(key)) {
        memoryFallback.delete(key);
        memoryExpiry.delete(key);
        totalDeleted++;
      }
    }

    return totalDeleted;
  }

  /**
   * Clear cache by prefix (backwards compatibility alias for clearCache(prefix))
   * @param {string} prefix
   */
  async clearCache(prefix) {
    if (!prefix) return 0;
    const cleanPattern = prefix.endsWith("*") ? prefix : `${prefix}*`;
    return this.deleteCacheByPattern(cleanPattern);
  }
}

export const cacheService = new CacheService();
export default cacheService;
