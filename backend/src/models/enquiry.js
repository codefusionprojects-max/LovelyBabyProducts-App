import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter your full name"],
      trim: true,
      maxLength: [120, "Name cannot exceed 120 characters"],
    },
    email: {
      type: String,
      required: [true, "Please enter your email address"],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email address",
      ],
    },
    phone: {
      type: String,
      required: [true, "Please enter your mobile number"],
      trim: true,
      maxLength: [20, "Phone number cannot exceed 20 characters"],
    },
    businessName: {
      type: String,
      trim: true,
      maxLength: [150, "Business name cannot exceed 150 characters"],
    },
    businessType: {
      type: String,
      trim: true,
      maxLength: [100, "Business type cannot exceed 100 characters"],
    },
    city: {
      type: String,
      trim: true,
      maxLength: [120, "City / State cannot exceed 120 characters"],
    },
    category: {
      type: String,
      trim: true,
      maxLength: [100, "Category cannot exceed 100 characters"],
    },
    message: {
      type: String,
      required: [true, "Please enter a message"],
      trim: true,
      maxLength: [3000, "Message cannot exceed 3000 characters"],
    },
    kind: {
      type: String,
      enum: ["contact", "wholesale", "catalogue"],
      default: "contact",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, kind: 1 });

export default mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema);
