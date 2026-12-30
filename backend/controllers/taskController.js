
const Task = require("../models/Task");
const mongoose = require("mongoose");

// Allowed task values
const VALID_STATUSES = [
  "Pending",
  "In Progress",
  "Completed"
];

const VALID_PRIORITIES = [
  "Low",
  "Medium",
  "High"
];

// Validate task input
const validateTaskData = (data, isUpdate = false) => {
  const errors = {};

  if (!isUpdate || data.title !== undefined) {
    if (
      typeof data.title !== "string" ||
      !data.title.trim()
    ) {
      errors.title = "A valid task title is required.";
    } else if (data.title.trim().length > 100) {
      errors.title = "Task title cannot exceed 100 characters.";
    }
  }

  if (data.description !== undefined) {
    if (typeof data.description !== "string") {
      errors.description = "Description must be text.";
    } else if (data.description.length > 1000) {
      errors.description = "Description cannot exceed 1000 characters.";
    }
  }

  if (data.status !== undefined) {
    if (!VALID_STATUSES.includes(data.status)) {
      errors.status = "Invalid task status.";
    }
  }

  if (data.priority !== undefined) {
    if (!VALID_PRIORITIES.includes(data.priority)) {
      errors.priority = "Invalid task priority.";
    }
  }

  if (data.dueDate !== undefined && data.dueDate !== null && data.dueDate !== "") {
    if (
      typeof data.dueDate !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(data.dueDate) ||
      !Number.isFinite(Date.parse(`${data.dueDate}T00:00:00.000Z`)) ||
      new Date(`${data.dueDate}T00:00:00.000Z`).toISOString().slice(0, 10) !== data.dueDate
    ) {
      errors.dueDate = "Please provide a valid due date.";
    }
  }

  return errors;
};

// Create a task
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    const errors = validateTaskData(req.body);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: "Please check the supplied task details.",
        errors
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || "",
      status: status || "Pending",
      priority: priority || "Medium",
      dueDate: dueDate || null,
      user: req.userId
    });

    return res.status(201).json({
      message: "Task created successfully.",
      task
    });
  } catch (error) {
    console.error("Create task error:", error.message);

    return res.status(500).json({
      message: "Could not create task."
    });
  }
};

// Get all tasks belonging to logged-in user
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.userId
    }).sort({ createdAt: -1 });

    return res.json({ tasks });
  } catch (error) {
    console.error("Get tasks error:", error.message);

    return res.status(500).json({
      message: "Could not fetch tasks."
    });
  }
};

// Get one task
exports.getTaskById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID."
      });
    }

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    return res.json({ task });
  } catch (error) {
    console.error("Get task error:", error.message);

    return res.status(500).json({
      message: "Could not fetch task."
    });
  }
};

// Update a task
exports.updateTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID."
      });
    }

    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
      "dueDate"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide at least one valid field to update."
      });
    }

    const errors = validateTaskData(updates, true);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: "Please check the supplied task details.",
        errors
      });
    }

    if (updates.title !== undefined) {
      updates.title = updates.title.trim();
    }

    if (updates.dueDate === "") {
      updates.dueDate = null;
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    return res.json({
      message: "Task updated successfully.",
      task
    });
  } catch (error) {
    console.error("Update task error:", error.message);

    return res.status(400).json({
      message: "Could not update task. Check the supplied values."
    });
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID."
      });
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    return res.json({
      message: "Task deleted successfully."
    });
  } catch (error) {
    console.error("Delete task error:", error.message);

    return res.status(500).json({
      message: "Could not delete task."
    });
  }
};

// Get task statistics
exports.getTaskStats = async (req, res) => {
  try {
    const userFilter = {
      user: new mongoose.Types.ObjectId(req.userId)
    };

    const [total, pending, inProgress, completed] =
      await Promise.all([
        Task.countDocuments(userFilter),
        Task.countDocuments({
          ...userFilter,
          status: "Pending"
        }),
        Task.countDocuments({
          ...userFilter,
          status: "In Progress"
        }),
        Task.countDocuments({
          ...userFilter,
          status: "Completed"
        })
      ]);

    return res.json({
      total,
      pending,
      inProgress,
      completed
    });
  } catch (error) {
    console.error("Task statistics error:", error.message);

    return res.status(500).json({
      message: "Could not fetch task statistics."
    });
  }
};
