const express = require("express");
const router = express.Router();
const {
  createTask,
  getTasksByProject,
  getTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  getTasksByStatus,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

// All routes are protected
router.use(protect);

// Task CRUD routes
router.post("/", createTask);
router.get("/:taskId", getTask);
router.put("/:taskId", updateTask);
router.delete("/:taskId", deleteTask);

// Task status update (for Kanban drag-and-drop)
router.patch("/:taskId/status", updateTaskStatus);

// Project-based routes
router.get("/project/:projectId", getTasksByProject);

// Kanban board view (group by status)
router.get("/kanban/:projectId", getTasksByStatus);

module.exports = router;
