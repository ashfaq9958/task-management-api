import { Router } from "express";
import mongoose from "mongoose";

import {
  getTasks,
  getTaskById,
  getTasksWithUsers,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";

const router = Router();

// Validate task ID
router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
  }

  req.taskId = id;

  next();
});

// Get all tasks
router.get("/tasks", getTasks);

// Get tasks with user details
router.get("/tasks/with-users", getTasksWithUsers);

// Get task by ID
router.get("/tasks/:id", getTaskById);

// Create task
router.post("/tasks", createTask);

// update task
router.patch("/tasks/:id", updateTask);

// delete task
router.delete("/tasks/:id", deleteTask);

export default router;
