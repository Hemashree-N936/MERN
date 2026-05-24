const Task = require("../models/Task");
const Project = require("../models/Project");
const asyncHandler = require("../utils/asyncHandler");

/**
 * Create a new task
 * @route POST /api/tasks
 * @access Private
 */
exports.createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, dueDate, assignedTo, project } = req.body;

  // Validation
  if (!title || !project) {
    return res.status(400).json({
      error: "Please provide title and project",
    });
  }

  // Check if project exists
  const projectExists = await Project.findById(project);
  if (!projectExists) {
    return res.status(404).json({
      error: "Project not found",
    });
  }

  // Create task
  const task = await Task.create({
    title,
    description,
    priority: priority || "Medium",
    dueDate,
    assignedTo,
    project,
  });

  // Populate references
  await task.populate(["assignedTo", "project"]);

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    task,
  });
});

/**
 * Get all tasks by project
 * @route GET /api/tasks/project/:projectId
 * @access Private
 */
exports.getTasksByProject = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { status, priority, assignedTo } = req.query;

  // Build filter object
  const filter = { project: projectId };

  if (status) {
    filter.status = status;
  }

  if (priority) {
    filter.priority = priority;
  }

  if (assignedTo) {
    filter.assignedTo = assignedTo;
  }

  // Get tasks
  const tasks = await Task.find(filter)
    .populate("assignedTo", "name email")
    .populate("project", "name")
    .sort({ createdAt: -1 });

  if (!tasks) {
    return res.status(404).json({
      error: "No tasks found",
    });
  }

  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks,
  });
});

/**
 * Get single task
 * @route GET /api/tasks/:taskId
 * @access Private
 */
exports.getTask = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  const task = await Task.findById(taskId)
    .populate("assignedTo")
    .populate("project");

  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  res.status(200).json({
    success: true,
    task,
  });
});

/**
 * Update task (including status for Kanban drag-and-drop)
 * @route PUT /api/tasks/:taskId
 * @access Private
 */
exports.updateTask = asyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const { title, description, status, priority, dueDate, assignedTo } = req.body;

  // Check if task exists
  let task = await Task.findById(taskId);
  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  // Update allowed fields
  if (title) task.title = title;
  if (description) task.description = description;
  if (status) {
    // Validate status value
    if (!["Todo", "In Progress", "Done"].includes(status)) {
      return res.status(400).json({
        error: "Invalid status. Must be: Todo, In Progress, or Done",
      });
    }
    task.status = status;
  }
  if (priority) {
    // Validate priority value
    if (!["Low", "Medium", "High"].includes(priority)) {
      return res.status(400).json({
        error: "Invalid priority. Must be: Low, Medium, or High",
      });
    }
    task.priority = priority;
  }
  if (dueDate) task.dueDate = dueDate;
  if (assignedTo) task.assignedTo = assignedTo;

  // Save task
  await task.save();

  // Populate references
  await task.populate(["assignedTo", "project"]);

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    task,
  });
});

/**
 * Update task status (quick update for Kanban)
 * @route PATCH /api/tasks/:taskId/status
 * @access Private
 */
exports.updateTaskStatus = asyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body;

  // Validation
  if (!status) {
    return res.status(400).json({
      error: "Please provide a status",
    });
  }

  if (!["Todo", "In Progress", "Done"].includes(status)) {
    return res.status(400).json({
      error: "Invalid status. Must be: Todo, In Progress, or Done",
    });
  }

  // Update task status
  const task = await Task.findByIdAndUpdate(
    taskId,
    { status },
    { new: true, runValidators: true }
  ).populate(["assignedTo", "project"]);

  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Task status updated successfully",
    task,
  });
});

/**
 * Delete task
 * @route DELETE /api/tasks/:taskId
 * @access Private
 */
exports.deleteTask = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  const task = await Task.findByIdAndDelete(taskId);

  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
});

/**
 * Get tasks by status (for Kanban board)
 * @route GET /api/tasks/kanban/:projectId
 * @access Private
 */
exports.getTasksByStatus = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  const tasks = await Task.find({ project: projectId })
    .populate("assignedTo", "name email")
    .populate("project", "name")
    .sort({ priority: -1, createdAt: -1 });

  if (!tasks) {
    return res.status(404).json({
      error: "No tasks found",
    });
  }

  // Group tasks by status
  const tasksByStatus = {
    Todo: tasks.filter((t) => t.status === "Todo"),
    "In Progress": tasks.filter((t) => t.status === "In Progress"),
    Done: tasks.filter((t) => t.status === "Done"),
  };

  res.status(200).json({
    success: true,
    kanbanBoard: tasksByStatus,
  });
});
