const jwt = require("jsonwebtoken");
const asyncHandler = require("../utils/asyncHandler");

/**
 * Protect routes - verify JWT token
 * @middleware
 */
exports.protect = asyncHandler(async (req, res, next) => {
  let token;

  // Get token from Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      error: "Not authorized to access this route",
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(401).json({
      error: "Not authorized to access this route",
    });
  }
});

/**
 * Restrict to specific roles
 * @param {...string} roles - Allowed roles
 * @returns {Function} Express middleware
 */
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: "User role not authorized to access this route",
      });
    }
    next();
  };
};
