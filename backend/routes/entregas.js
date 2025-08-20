const express = require("express");
const router = express.Router();
const ExcelJS = require("exceljs");
const Entrega = require("../models/Entrega"); // modelo mongoose de entregas

// =====================
// POST - Registrar nueva entrega
// =====================
router.post("/", async (req, res) => {
  try {
    const { transportador, documentoEntrega, fechaAsignacion, notasEntrega } = req.body;

    if (!transportador || !documentoEntrega || !fechaAsignacion) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const nuevaEntrega = new Entrega({
      transportador,
      documentoEntrega,
      fechaAsignacion,
      notasEntrega,
    });

    await nuevaEntrega.save();
    res.json({ message: "Entrega registrada exitosamente", entrega: nuevaEntrega });
  } catch (err) {
    console.error("Error al registrar entrega:", err);
    res.status(500).json({ error: "Error al registrar entrega" });
  }
});

// =====================
// GET - Exportar entregas a Excel
// =====================
router.get("/export", async (req, res) => {
  try {
    const { transportador, fechaInicio, fechaFin } = req.query;

    const filtro = {};
    if (transportador) filtro.transportador = transportador;
    if (fechaInicio || fechaFin) {
      filtro.fechaAsignacion = {};
      if (fechaInicio) filtro.fechaAsignacion.$gte = new Date(fechaInicio);
      if (fechaFin) filtro.fechaAsignacion.$lte = new Date(fechaFin);
    }

    const entregas = await Entrega.find(filtro);

    // Crear workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Entregas");

    // Encabezados
    worksheet.columns = [
      { header: "Transportador", key: "transportador", width: 25 },
      { header: "Documento Entrega", key: "documentoEntrega", width: 25 },
      { header: "Fecha Asignación", key: "fechaAsignacion", width: 20 },
      { header: "Notas", key: "notasEntrega", width: 40 },
    ];

    // Agregar filas
    entregas.forEach((e) => {
      worksheet.addRow({
        transportador: e.transportador,
        documentoEntrega: e.documentoEntrega,
        fechaAsignacion: e.fechaAsignacion ? e.fechaAsignacion.toISOString().split("T")[0] : "",
        notasEntrega: e.notasEntrega || "",
      });
    });

    // Enviar como archivo
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=entregas.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error("Error al exportar Excel:", err);
    res.status(500).json({ error: "Error al exportar entregas a Excel" });
  }
});

module.exports = router;
