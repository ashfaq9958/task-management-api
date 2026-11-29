import * as taskService from "../services/task.service.js";

// Get all tasks
export const getTasks = (req, res, next) => {
  try {
    const tasks = taskService.getTasks(req.query);

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Get task by ID
export const getTaskById = (req, res, next) => {
  try {
    const task = taskService.getTaskById(req.taskId);

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// Create a task
export const createTask = (req, res, next) => {
  try {
    const task = taskService.createTask(req.body);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};
