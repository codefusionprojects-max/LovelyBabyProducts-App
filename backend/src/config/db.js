import logger from "../utils/logger.js";
import mongoose from "mongoose";
import dns from "node:dns";

// Configure DNS resolution for MongoDB Atlas SRV connection strings
// Fixes querySrv ETIMEOUT on Windows and networks with restrictive local DNS
dns.setDefaultResultOrder("ipv4first");
try {
  dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
} catch (err) {
  logger.warn(`Could not set custom DNS servers: ${err.message}`);
}

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      maxPoolSize: 100,
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      family: 4,
    });
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    logger.error(`Error connecting to MongoDB: ${error.message}`);
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    logger.info("MongoDB Disconnected successfully");
  } catch (error) {
    console.error("Error disconnecting MongoDB:", error);
  }
};
