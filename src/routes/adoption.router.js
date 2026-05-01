const express = require("express");
const router = express.Router();



router.get("/", (req, res) => {
  res.status(200).json({ message: "Listado de adopciones" });
});

router.post("/", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Falta el nombre" });
  }

  res.status(201).json({ message: "Adopción creada", data: { name } });
});
/*
 * @swagger
 * /adoption:
 *   get:
 *     summary: Obtener adopciones
 *     responses:
 *       200:
 *         description: Lista de adopciones
 */
module.exports = router;