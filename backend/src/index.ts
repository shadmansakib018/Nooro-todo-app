import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// ✅ Get all tasks
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await prisma.task.findMany();
    res.json({ success: true, message: "Tasks fetched successfully", data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch tasks", error });
  }
});

// ✅ Create a new task
app.post("/tasks", async (req, res) => {
  try {
    const { title, color } = req.body;
    if (!title || !color) {
      return res.status(400).json({ success: false, message: "Title and color are required" });
    }

    const task = await prisma.task.create({
      data: { title, color },
    });

    res.json({ success: true, message: "Task created successfully", data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to create task", error });
  }
});

// ✅ Update completed status
app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    const task = await prisma.task.update({
      where: { id: Number(id) },
      data: { completed },
    });

    res.json({ success: true, message: "Task updated successfully", data: task });
  } catch (error) {
    res.status(404).json({ success: false, message: "Task not found or failed to update", error });
  }
});

// ✅ Edit task (title or color)
app.patch("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, color } = req.body;

    const task = await prisma.task.update({
      where: { id: Number(id) },
      data: {
        ...(title && { title }),
        ...(color && { color }),
      },
    });

    res.json({ success: true, message: "Task edited successfully", data: task });
  } catch (error) {
    res.status(404).json({ success: false, message: "Task not found or failed to edit", error });
  }
});

// ✅ Delete task
app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.task.delete({
      where: { id: Number(id) },
    });

    res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(404).json({ success: false, message: "Task not found or failed to delete", error });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
