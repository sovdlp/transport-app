const mongoose = require("mongoose");

const entregaSchema = new mongoose.Schema({
  transportador: { type: String, required: true },
  documentoEntrega: { type: String, required: true },
  fechaAsignacion: { type: Date, required: true },
  notasEntrega: { type: String },
});

module.exports = mongoose.model("Entrega", entregaSchema);
