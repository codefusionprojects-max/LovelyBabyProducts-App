import Redis from "ioredis";
import getRedisConfig from "../config/redis.js";
import logger from "../utils/logger.js";

let redisClient = null;
let isConnected = false;
let connectionAttempted = false;
let loggedFailureOnce = false;

export const initRedis = () => {
  if (redisClient) return redisClient;

  try {
    const config = getRedisConfig();
    if (!config || !config.enabled) {
      if (!loggedFailureOnce) {
        loggedFailureOnce = true;
        logger.info("[Redis] REDIS_URL not set in environment. Running with high-performance in-memory cache.");
      }
      return null;
    }

    if (config.url) {
      redisClient = new Redis(config.url, config);
    } else {
      redisClient = new Redis(config);
    }

    redisClient.on("connect", () => {
      isConnected = true;
      logger.info("[Redis] Successfully connected to Redis server");
    });

    redisClient.on("ready", () => {
      isConnected = true;
      logger.info("[Redis] Client is ready for commands");
    });

    redisClient.on("error", (err) => {
      isConnected = false;
      if (!loggedFailureOnce) {
        loggedFailureOnce = true;
        logger.warn(`[Redis] Could not connect to Redis: ${err.message}. Operating with in-memory cache fallback.`);
      }
    });

    redisClient.on("close", () => {
      isConnected = false;
    });

    // Proactively connect
    if (!connectionAttempted) {
      connectionAttempted = true;
      redisClient.connect().catch((err) => {
        isConnected = false;
        if (!loggedFailureOnce) {
          loggedFailureOnce = true;
          logger.warn(`[Redis] Initial connection error: ${err.message}. Operating with in-memory cache fallback.`);
        }
      });
    }

    return redisClient;
  } catch (error) {
    if (!loggedFailureOnce) {
      loggedFailureOnce = true;
      logger.info(`[Redis] Running in in-memory fallback cache mode: ${error.message}`);
    }
    return null;
  }
};

export const getRedisClient = () => {
  if (!redisClient) {
    return initRedis();
  }
  return redisClient;
};

export const isRedisReady = () => {
  return isConnected && redisClient && redisClient.status === "ready";
};

export const disconnectRedis = async () => {
  if (redisClient) {
    try {
      await redisClient.quit();
      isConnected = false;
      logger.info("[Redis] Client disconnected gracefully");
    } catch (err) {
      redisClient.disconnect();
    }
  }
};

export default getRedisClient;
