import * as taskService from "../services/task.service.js";

// Get all tasks
export const getTasks = async (req, res, next) => {
  try {
    const result = await taskService.getTasks(req.query);

    res.status(200).json({
      success: true,
      count: result.tasks.length,
      pagination: {
        totalTasks: result.totalTasks,
        totalPages: result.totalPages,
        currentPage: result.currentPage,
        limit: result.limit,
        hasNextPage: result.hasNextPage,
        hasPrevPage: result.hasPrevPage,
      },
      tasks: result.tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Get task by ID
export const getTaskById = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.taskId);

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// Get tasks with user details
export const getTasksWithUsers = async (req, res, next) => {
  try {
    const tasks = await taskService.getTasksWithUsers();

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Create a task
export const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask(req.body);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const updatedTask = await taskService.updateTask(req.taskId, req.body);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const deletedTask = await taskService.deleteTask(req.taskId);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      task: deletedTask,
    });
  } catch (error) {
    next(error);
  }
};
