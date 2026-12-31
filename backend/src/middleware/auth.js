import catchAsyncErrors from "./catchAsyncErrors.js";
import ErrorHandler from "../utils/errorHandler.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

/**
 * 🔐 Authenticate User Middleware
 * Verifies JWT from Authorization header or cookie and attaches user to req.user
 */
export const isAuthenticatedUser = catchAsyncErrors(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies) {
    token = req.cookies.jwt || req.cookies.token;
  }

  if (!token) {
    return next(new ErrorHandler("Login first to access this resource", 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.id);

  if (!req.user) {
    return next(new ErrorHandler("User not found or session expired", 401));
  }

  next();
});

// Alias for protect
export const protect = isAuthenticatedUser;

/**
 * 👑 Authorize User Roles Middleware
 * @param  {...string} roles
 */
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `Role (${req.user?.role || "guest"}) is not allowed to access this resource`,
          403
        )
      );
    }
    next();
  };
};

export const adminOnly = authorizeRoles("admin");
export const adminOrStaff = authorizeRoles("admin", "staff");

export default {
  isAuthenticatedUser,
  protect,
  authorizeRoles,
  adminOnly,
  adminOrStaff
};
