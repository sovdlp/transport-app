const mongoose = require('mongoose');

const transportadorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true }
});

const Transportador = mongoose.model('Transportador', transportadorSchema);

module.exports = Transportador;
