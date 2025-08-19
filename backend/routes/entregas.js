const express = require("express");
const router = express.Router();
const Entrega = require("../models/Entrega");
const ExcelJS = require("exceljs");
const authMiddleware = require("../middleware/auth");

// Obtener entregas con filtros
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { transportador, fechaInicio, fechaFin } = req.query;
    const query = {};

    if (transportador) {
      query.transportador = transportador;
    }
    if (fechaInicio || fechaFin) {
      query.fechaAsignacion = {};
      if (fechaInicio) {
        query.fechaAsignacion.$gte = new Date(fechaInicio);
      }
      if (fechaFin) {
        // sumamos 1 día para incluir la fecha fin completa
        let fin = new Date(fechaFin);
        fin.setDate(fin.getDate() + 1);
        query.fechaAsignacion.$lt = fin;
      }
    }

    const entregas = await Entrega.find(query).sort({ fechaAsignacion: -1 });
    res.json(entregas);
  } catch (error) {
    console.error("Error al obtener entregas:", error);
    res.status(500).json({ message: "Error al obtener entregas" });
  }
});

// Exportar entregas filtradas a Excel
router.get("/export", authMiddleware, async (req, res) => {
  try {
    const { transportador, fechaInicio, fechaFin } = req.query;
    const query = {};

    if (transportador) {
      query.transportador = transportador;
    }
    if (fechaInicio || fechaFin) {
      query.fechaAsignacion = {};
      if (fechaInicio) {
        query.fechaAsignacion.$gte = new Date(fechaInicio);
      }
      if (fechaFin) {
        let fin = new Date(fechaFin);
        fin.setDate(fin.getDate() + 1);
        query.fechaAsignacion.$lt = fin;
      }
    }

    const entregas = await Entrega.find(query).sort({ fechaAsignacion: -1 });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Entregas");

    worksheet.columns = [
      { header: "Transportador", key: "transportador", width: 25 },
      { header: "Documento", key: "documentoEntrega", width: 25 },
      { header: "Fecha Asignación", key: "fechaAsignacion", width: 20 },
      { header: "Notas", key: "notasEntrega", width: 40 },
      { header: "Estado", key: "completada", width: 15 }
    ];

    entregas.forEach((entrega) => {
      worksheet.addRow({
        transportador: entrega.transportador,
        documentoEntrega: entrega.documentoEntrega,
        fechaAsignacion: entrega.fechaAsignacion
          ? entrega.fechaAsignacion.toISOString().split("T")[0]
          : "",
        notasEntrega: entrega.notasEntrega || "",
        completada: entrega.completada ? "Completada" : "Pendiente"
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=entregas.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error al exportar entregas:", error);
    res.status(500).json({ message: "Error al exportar entregas" });
  }
});

module.exports = router;
