import Enquiry from "../models/enquiry.js";
import ErrorHandler from "../utils/errorHandler.js";
import catchAsyncErrors from "../middleware/catchAsyncErrors.js";
import { sendResponse } from "../helpers/response.js";

const ALLOWED_KINDS = ["contact", "wholesale", "catalogue"];

//
// 📨 CREATE ENQUIRY (PUBLIC)
//
export const createEnquiry = catchAsyncErrors(async (req, res, next) => {
  const {
    name,
    email,
    phone,
    businessName,
    businessType,
    city,
    category,
    message,
    kind = "contact",
  } = req.body;

  const payload = {
    name,
    email,
    phone,
    message,
    businessName,
    businessType,
    city,
    category,
    kind: ALLOWED_KINDS.includes(kind) ? kind : "contact",
  };

  const enquiry = await Enquiry.create(payload);

  res.status(201).json({
    success: true,
    message: "Thank you for reaching out. Our team will get back to you shortly.",
    enquiry: {
      id: enquiry._id,
      kind: enquiry.kind,
      createdAt: enquiry.createdAt,
    },
  });
});

//
// 👑 GET ALL ENQUIRIES (ADMIN)
//
export const getEnquiries = catchAsyncErrors(async (req, res, next) => {
  const filter = {};
  if (req.query.kind) filter.kind = req.query.kind;
  if (req.query.status) filter.status = req.query.status;

  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).lean();

  res.status(200).json({
    success: true,
    results: enquiries.length,
    enquiries,
  });
});

//
// 👑 UPDATE ENQUIRY STATUS (ADMIN)
//
export const updateEnquiryStatus = catchAsyncErrors(async (req, res, next) => {
  const { status } = req.body;

  if (!["new", "contacted", "closed"].includes(status)) {
    return next(new ErrorHandler("Invalid enquiry status", 400));
  }

  const enquiry = await Enquiry.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!enquiry) {
    return next(new ErrorHandler("Enquiry not found", 404));
  }

  res.status(200).json({ success: true, enquiry });
});

//
// 👑 DELETE ENQUIRY (ADMIN)
//
export const deleteEnquiry = catchAsyncErrors(async (req, res, next) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

  if (!enquiry) {
    return next(new ErrorHandler("Enquiry not found", 404));
  }

  res.status(200).json({ success: true, message: "Enquiry deleted successfully" });
});
