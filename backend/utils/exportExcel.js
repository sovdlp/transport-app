// backend/utils/exportExcel.js
const ExcelJS = require("exceljs");

async function exportEntregasToExcel(entregas) {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Entregas");

  worksheet.columns = [
    { header: "Transportador", key: "transportador", width: 25 },
    { header: "Documento", key: "documento", width: 20 },
    { header: "Fecha Asignación", key: "fechaAsignacion", width: 20 },
    { header: "Notas", key: "notas", width: 30 },
    { header: "Estado", key: "estado", width: 15 },
  ];

  entregas.forEach((entrega) => {
    worksheet.addRow({
      transportador: entrega.transportador,
      documento: entrega.documentoEntrega,
      fechaAsignacion: entrega.fechaAsignacion.toISOString().split("T")[0],
      notas: entrega.notasEntrega,
      estado: entrega.completada ? "Completada" : "Pendiente",
    });
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return buffer;
}

module.exports = exportEntregasToExcel;
