const express = require("express");
const router = express.Router();
const Transportador = require("../models/Transportador");

// ✅ GET - Obtener todos los transportadores
router.get("/", async (req, res) => {
  try {
    const transportadores = await Transportador.find();
    res.json(transportadores);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener transportadores" });
  }
});

// ✅ POST - Registrar nuevo transportador (con validación de duplicados)
router.post("/", async (req, res) => {
  try {
    const { nombre, email } = req.body;

    if (!nombre || !email) {
      return res.status(400).json({ error: "Nombre y email son obligatorios" });
    }

    // Verificar si ya existe un transportador con ese email
    const transportadorExistente = await Transportador.findOne({ email });
    if (transportadorExistente) {
      return res.status(400).json({ error: "El transportador ya existe con ese email" });
    }

    const nuevoTransportador = new Transportador({ nombre, email });
    await nuevoTransportador.save();

    res.status(201).json({ message: "Transportador registrado con éxito", transportador: nuevoTransportador });
  } catch (err) {
    res.status(500).json({ error: "Error al registrar transportador" });
  }
});

module.exports = router;
