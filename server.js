const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "data", "tasks.json");

// Get all tasks
app.get("/api/tasks", (req, res) => {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "File error" });
    res.json(JSON.parse(data || "[]"));
  });
});

// Create new task
app.post("/api/tasks", (req, res) => {
  const { title, description = "", priority } = req.body;
  const allowed = ["low", "medium", "high", "urgent"];
  if (!title || !priority || !allowed.includes(priority)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const newTask = {
    taskId: "TASK-" + Date.now(),
    title,
    description,
    priority,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  fs.readFile(filePath, "utf8", (err, data) => {
    const tasks = data ? JSON.parse(data) : [];
    tasks.push(newTask);
    fs.writeFile(filePath, JSON.stringify(tasks, null, 2), () => {
      res.status(201).json(newTask);
    });
  });
});

app.listen(process.env.PORT || 3000, () =>
  console.log("Server running...")
);