import express from "express";
import Todo from "../models/todo.js";

const router = express.Router();

// GET - Alle Todos
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find();

    res.json(todos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fehler beim Abrufen der Todos" });
  }
});

// POST - Neues Todo erstellen
router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    const todo = await Todo.create({
      title: title,
    });

    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fehler beim Erstellen des todos" });
  }
});

// PUT - Todo Aktuilisieren
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndUpdate(
      id,
      {
        title: req.body.title,
        completed: req.body.completed,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!todo) {
      return res.status(404).json({
        message: "Todo nicht gefunden",
      });
    }
    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fehler beim aktuiliesiren des todos" });
  }
});

// DELETE - delete des todos
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) return res.status(404).json({ message: "Todo nicht gefunden" });
    res.json({ message: "Todo erfolgreiche gelöscht" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fehler beim Delete des todos" });
  }
});

export default router;
