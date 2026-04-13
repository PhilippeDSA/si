const express = require("express");
const router = express.Router();

// GET
router.get("/", (req, res) => {
  res.status(200).json({ message: "Listado de adopciones" });
});

// POST
router.post("/", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Falta el nombre" });
  }

  res.status(201).json({ message: "Adopción creada", data: { name } });
});
router.get("/:id", (req, res) => {
  const { id } = req.params;

  if (id === "1") {
    return res.status(200).json({ id, name: "Firulais" });
  }

  res.status(404).json({ error: "No encontrado" });
});

// DELETE
router.delete("/:id", (req, res) => {
  res.status(200).json({ message: "Adopción eliminada" });
});
// 🔥 ESTO ES LO MÁS IMPORTANTE
module.exports = router;