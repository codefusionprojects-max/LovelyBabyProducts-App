import express from "express";
import rateLimit from "express-rate-limit";
import {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../controllers/enquiryController.js";
import { isAuthenticatedUser, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

// Public: prevent spam on the enquiry forms
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: "Too many enquiries submitted from this IP, please try again later",
});

router.route("/enquiries").post(enquiryLimiter, createEnquiry);

// Admin
router.get(
  "/admin/enquiries",
  isAuthenticatedUser,
  authorizeRoles("admin"),
  getEnquiries
);
router
  .route("/admin/enquiries/:id")
  .put(isAuthenticatedUser, authorizeRoles("admin"), updateEnquiryStatus)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteEnquiry);

export default router;
