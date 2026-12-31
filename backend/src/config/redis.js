import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

/**
 * Build Redis connection configuration options.
 * If REDIS_URL or REDIS_HOST is not explicitly configured, or REDIS_ENABLED=false,
 * Redis is marked as disabled and CacheService runs in high-speed in-memory mode.
 */
export const getRedisConfig = () => {
  if (process.env.REDIS_ENABLED === "false") {
    return { enabled: false };
  }

  // Only enable Redis if an explicit REDIS_URL or REDIS_HOST is provided
  if (!process.env.REDIS_URL && !process.env.REDIS_HOST) {
    return { enabled: false };
  }

  const isProduction = process.env.NODE_ENV === "production";

  if (process.env.REDIS_URL) {
    return {
      enabled: true,
      url: process.env.REDIS_URL,
      maxRetriesPerRequest: 1,
      enableReadyCheck: true,
      showFriendlyErrorStack: false,
      retryStrategy(times) {
        if (!isProduction || times > 5) {
          return null; // Stop reconnecting in dev or after 5 attempts in prod
        }
        return Math.min(times * 200, 3000);
      },
    };
  }

  const host = process.env.REDIS_HOST;
  const port = Number(process.env.REDIS_PORT) || 6379;
  const password = process.env.REDIS_PASSWORD || undefined;
  const tls = process.env.REDIS_TLS === "true" ? {} : undefined;

  return {
    enabled: true,
    host,
    port,
    password,
    tls,
    maxRetriesPerRequest: 1,
    enableReadyCheck: true,
    lazyConnect: true,
    showFriendlyErrorStack: false,
    retryStrategy(times) {
      if (!isProduction || times > 5) {
        return null;
      }
      return Math.min(times * 200, 3000);
    },
  };
};

export default getRedisConfig;
