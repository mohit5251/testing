import { sendError } from "../utils/sendError.js";

export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!allowedRoles.includes(user.role)) {
        return sendError(
          res,
          403,
          `Access denied. Role '${user.role}' is not allowed.`,
        );
      }

      next();
    } catch (error) {
      console.error("Authorize Middleware Error:", error);
      return res.status(500).json({
        success: false,
        message: "Server error in authorization",
      });
    }
  };
};
