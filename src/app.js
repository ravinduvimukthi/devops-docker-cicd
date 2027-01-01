const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Temporary task storage
let tasks = [
  {
    id: 1,
    title: "Learn Docker",
    completed: false,
  },
  {
    id: 2,
    title: "Learn CI/CD",
    completed: false,
  },
];

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to DevOps Task API",
    status: "Application is running",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
  });
});

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Create a task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Valid task title is required",
    });
  }

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    completed: false,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// Update a task
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find((task) => task.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Valid task title is required",
      });
    }

    task.title = title.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({
        message: "Completed must be a boolean",
      });
    }

    task.completed = completed;
  }

  res.json(task);
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
  const taskIndex = tasks.findIndex(
    (task) => task.id === Number(req.params.id)
  );

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  tasks.splice(taskIndex, 1);

  res.json({
    message: "Task deleted successfully",
  });
});

module.exports = app;
