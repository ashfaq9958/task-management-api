import Task from "../models/Task.js";

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Get all tasks
export const getTasks = async (filters = {}) => {
  const query = {};

  if (filters.status) {
    query.status = filters.status;
  }

  const searchTerm = filters.search?.trim();

  if (searchTerm) {
    const escapedSearch = escapeRegex(searchTerm);

    query.$or = [
      {
        title: {
          $regex: escapedSearch,
          $options: "i",
        },
      },
      {
        description: {
          $regex: escapedSearch,
          $options: "i",
        },
      },
    ];
  }

  let page = Number(filters.page) || 1;
  let limit = Number(filters.limit) || 10;

  if (!Number.isInteger(page) || page < 1) {
    page = 1;
  }

  if (!Number.isInteger(limit) || limit < 1) {
    limit = 10;
  }

  limit = Math.min(limit, 100);

  const skip = (page - 1) * limit;

  const allowedSortFields = ["createdAt", "title", "status"];

  const sortField = filters.sort?.startsWith("-")
    ? filters.sort.slice(1)
    : filters.sort;

  const sort = allowedSortFields.includes(sortField)
    ? filters.sort
    : "-createdAt";

  const [tasks, totalTasks] = await Promise.all([
    Task.find(query).sort(sort).skip(skip).limit(limit),
    Task.countDocuments(query),
  ]);

  const totalPages = Math.ceil(totalTasks / limit);

  return {
    tasks,
    totalTasks,
    totalPages,
    currentPage: page,
    limit,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1 && totalPages > 0,
  };
};

// Get a task by ID
export const getTaskById = async (id) => {
  const task = await Task.findById(id);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return task;
};

// Create a task
export const createTask = async (taskData) => {
  const newTask = await Task.create({
    title: taskData.title,
    description: taskData.description,
    status: taskData.status || "pending",
  });

  return newTask;
};

// Update a task
export const updateTask = async (id, taskData) => {
  const allowedFields = ["title", "description", "status"];

  // Allow only supported fields to be updated
  const updates = Object.fromEntries(
    Object.entries(taskData).filter(([key]) => allowedFields.includes(key)),
  );

  if (Object.keys(updates).length === 0) {
    const error = new Error("No valid fields provided for update");
    error.statusCode = 400;
    throw error;
  }

  const updatedTask = await Task.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });

  if (!updatedTask) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return updatedTask;
};

// Delete a task
export const deleteTask = async (id) => {
  const deletedTask = await Task.findByIdAndDelete(id);

  if (!deletedTask) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return deletedTask;
};

// Get tasks with user details using aggregation
export const getTasksWithUsers = async () => {
  const tasks = await Task.aggregate([
    {
      $match: {
        status: "pending",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "userDetails",
      },
    },
    {
      $unwind: {
        path: "$userDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $project: {
        _id: 1,
        title: 1,
        status: 1,
        userName: "$userDetails.name",
        userEmail: "$userDetails.email",
      },
    },
  ]);

  return tasks;
};
