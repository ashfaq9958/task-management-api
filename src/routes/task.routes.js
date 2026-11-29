import { Router } from "express";

import {
  getTasks,
  getTaskById,
  createTask,
} from "../controllers/task.controller.js";

const router = Router();

// Validate task ID
router.param("id", (req, res, next, id) => {
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
  }

  req.taskId = Number(id);

  next();
});

// Get all tasks
router.get("/tasks", getTasks);

// Get task by ID
router.get("/tasks/:id", getTaskById);

// Create task
router.post("/tasks", createTask);

export default router;
