import express from "express";
import { checkPincode } from "../controllers/delhiveryControllers.js";
import { cacheMiddleware } from "../cache/cache.middleware.js";

const router = express.Router();

router.route("/serviceability/:pincode").get(cacheMiddleware(86400), checkPincode);

export default router;
