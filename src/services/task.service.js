let tasks = [
  {
    id: 101,
    title: "Learn Express.js",
    description: "Understand Express fundamentals",
    status: "pending",
  },
  {
    id: 102,
    title: "Learn Node.js",
    description: "Understand Node.js fundamentals",
    status: "completed",
  },
];

// Get all tasks
export const getTasks = (filters = {}) => {
  if (filters.status) {
    return tasks.filter((task) => task.status === filters.status);
  }

  return tasks;
};

// Get a task by ID
export const getTaskById = (id) => {
  const task = tasks.find((task) => task.id === id);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return task;
};

// Create a task
export const createTask = (taskData) => {
  const newTask = {
    id: tasks.length ? Math.max(...tasks.map((task) => task.id)) + 1 : 101,
    title: taskData.title,
    description: taskData.description || "",
    status: taskData.status || "pending",
  };

  tasks.push(newTask);

  return newTask;
};
