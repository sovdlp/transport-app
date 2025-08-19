const mongoose = require("mongoose");

const entregaSchema = new mongoose.Schema(
  {
    transportador: {
      type: String,
      required: [true, "El transportador es obligatorio"],
      trim: true
    },
    documentoEntrega: {
      type: String,
      required: [true, "El documento de entrega es obligatorio"],
      trim: true
    },
    fechaAsignacion: {
      type: Date,
      required: [true, "La fecha de asignación es obligatoria"],
      default: Date.now
    },
    notasEntrega: {
      type: String,
      trim: true
    },
    completada: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true, // agrega createdAt y updatedAt automáticamente
    versionKey: false
  }
);

// Antes de guardar, normalizamos la fecha para que no tenga hora
entregaSchema.pre("save", function (next) {
  if (this.fechaAsignacion) {
    this.fechaAsignacion.setHours(0, 0, 0, 0);
  }
  next();
});

module.exports = mongoose.model("Entrega", entregaSchema);
