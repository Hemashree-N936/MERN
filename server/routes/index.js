const express = require("express");
const router = express.Router();

// Import route handlers
const authRoutes = require("./auth");
const taskRoutes = require("./tasks");

// Register routes
router.use("/auth", authRoutes);
router.use("/tasks", taskRoutes);

// Health check endpoint
router.get("/health", (req, res) => {
  res.json({ status: "API is running" });
});

module.exports = router;
