const express = require('express');
const router = express.Router();
const Transportador = require('../models/Transportador');

// Obtener todos los transportadores
router.get('/', async (req, res) => {
  try {
    const lista = await Transportador.find();
    res.json(lista);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener transportadores' });
  }
});

module.exports = router;
