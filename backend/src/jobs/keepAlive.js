import axios from "axios";
import logger from "../utils/logger.js";

let keepAliveInterval = null;

/**
 * Resolves the primary URL to ping for keeping the instance awake.
 * @param {number} port 
 * @returns {string} Target health endpoint URL
 */
function resolveTargetUrl(port) {
  if (process.env.KEEP_ALIVE_URL) {
    return process.env.KEEP_ALIVE_URL;
  }

  if (process.env.RENDER_EXTERNAL_URL) {
    const baseUrl = process.env.RENDER_EXTERNAL_URL.replace(/\/$/, "");
    return `${baseUrl}/health`;
  }

  if (process.env.SERVER_URL) {
    const baseUrl = process.env.SERVER_URL.replace(/\/$/, "");
    return `${baseUrl}/health`;
  }

  if (process.env.NODE_ENV === "production" || process.env.NODE_ENV === "PRODUCTION") {
    return "https://milaya-app.onrender.com/health";
  }

  return `http://127.0.0.1:${port || 8080}/health`;
}

/**
 * Sends a lightweight HTTP GET health check ping.
 * @param {string} targetUrl 
 */
async function pingServer(targetUrl) {
  try {
    const startTime = Date.now();
    const response = await axios.get(targetUrl, {
      timeout: 10000,
      headers: {
        "User-Agent": "Milaya-KeepAlive-Worker/1.0",
        "X-Keep-Alive-Ping": "true"
      }
    });
    const latency = Date.now() - startTime;
    logger.info(`[Keep-Alive] Ping successful to ${targetUrl} (Status: ${response.status}, Latency: ${latency}ms)`);
  } catch (error) {
    logger.warn(`[Keep-Alive] Ping warning to ${targetUrl}: ${error.message || "Connection timeout"}`);
  }
}

/**
 * Starts the automated server self-ping keep-alive worker.
 * Runs in production mode or if KEEP_ALIVE_FORCE=true.
 * @param {number} port 
 */
export function startServerKeepAlive(port) {
  // Prevent duplicate intervals
  if (keepAliveInterval) {
    clearInterval(keepAliveInterval);
  }

  const isProduction = process.env.NODE_ENV === "production" || process.env.NODE_ENV === "PRODUCTION";
  const forceEnable = process.env.KEEP_ALIVE_FORCE === "true";

  // Skip self-pinging in local development unless explicitly forced
  if (!isProduction && !forceEnable) {
    logger.info("[Keep-Alive] Skipped in local development mode.");
    return () => {};
  }

  const intervalMs = Number(process.env.KEEP_ALIVE_INTERVAL_MS) || 8 * 60 * 1000; // 8 minutes
  const targetUrl = resolveTargetUrl(port);

  logger.info(`[Keep-Alive] Initializing automated self-ping service every ${intervalMs / 60000} minutes (Target: ${targetUrl})`);

  // First ping after 20 seconds of initial server boot
  const initialTimer = setTimeout(() => {
    pingServer(targetUrl);
  }, 20000);

  // Subsequent recurring interval pings
  keepAliveInterval = setInterval(() => {
    pingServer(targetUrl);
  }, intervalMs);

  // Unref timer so it doesn't block graceful shutdown if called
  if (keepAliveInterval.unref) {
    keepAliveInterval.unref();
  }

  return () => {
    clearTimeout(initialTimer);
    if (keepAliveInterval) {
      clearInterval(keepAliveInterval);
      keepAliveInterval = null;
    }
  };
}

/**
 * Stops the keep-alive scheduler.
 */
export function stopServerKeepAlive() {
  if (keepAliveInterval) {
    clearInterval(keepAliveInterval);
    keepAliveInterval = null;
    logger.info("[Keep-Alive] Service stopped.");
  }
}

export default {
  startServerKeepAlive,
  stopServerKeepAlive
};
