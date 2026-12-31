import logger from "./utils/logger.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import dns from "node:dns";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from backend/.env first
dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Ensure IPv4 first
dns.setDefaultResultOrder("ipv4first");

let server;

// Handle Uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error(`UNCAUGHT EXCEPTION: ${err.message}`);
  console.error(err.stack);
  logger.info("Shutting down due to uncaught exception...");
  setTimeout(() => {
    process.exit(1);
  }, 200);
});

import app from "./app.js";
import { connectDB } from "./config/db.js";
import { initRedis, disconnectRedis } from "./cache/redisClient.js";
import { seedPages } from "./config/pageSeeder.js";
import { startServerKeepAlive, stopServerKeepAlive } from "./jobs/keepAlive.js";

const PORT = Number(process.env.PORT) || 8080;

// Start Server listening immediately to prevent proxy ECONNREFUSED drops
server = app.listen(PORT, "0.0.0.0", async () => {
  logger.info(`Server is running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);

  try {
    await connectDB();
    initRedis();
    await seedPages();
    
    // Start server keep-alive heartbeat worker (production only)
    startServerKeepAlive(PORT);
  } catch (error) {
    logger.error(`Database/Service initialization error: ${error.message}`);
    console.error("Initialization error:", error);
  }
});

const gracefulShutdown = async (signal) => {
  logger.info(`Received ${signal}. Gracefully shutting down server...`);
  stopServerKeepAlive();
  await disconnectRedis();
  if (server) {
    server.close(() => {
      logger.info("HTTP server closed.");
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// Handle Unhandled Promise Rejections
process.on("unhandledRejection", (err) => {
  console.error(`UNHANDLED REJECTION: ${err.message}`);
  console.error(err.stack);
  logger.info("Shutting down server due to Unhandled Promise Rejection...");
  stopServerKeepAlive();
  disconnectRedis().finally(() => {
    if (server) {
      server.close(() => {
        setTimeout(() => {
          process.exit(1);
        }, 200);
      });
    } else {
      setTimeout(() => {
        process.exit(1);
      }, 200);
    }
  });
});

export default server;
