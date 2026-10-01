import API from "../api";
import type {
  Report,
  ReportData,
  ReportType,
} from "../interfaces/report.interfaces";

/*
|--------------------------------------------------------------------------
| GENERAR REPORTE
| Trae datos reales del backend
|--------------------------------------------------------------------------
*/

export const generateReport = async (
  type: ReportType,
  generatedBy: string
): Promise<Report> => {
  const res = await API.get(`/reports/${type}`);
  const data: ReportData = res.data;

  return {
    id: Date.now(),
    title: data.title,
    type,
    generatedAt: new Date().toISOString(),
    generatedBy,
    totalRecords: data.rows.length,
    data,
  };
};

/*
|--------------------------------------------------------------------------
| DESCARGAR REPORTE COMO CSV
|--------------------------------------------------------------------------
*/

const escapeCsvValue = (value: any): string => {
  if (value === null || value === undefined) return "";

  const stringValue = String(value);

  if (
    stringValue.includes(",") ||
    stringValue.includes('"') ||
    stringValue.includes("\n")
  ) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
};

export const downloadReportAsCsv = (report: Report) => {
  const { columns, rows } = report.data;

  const header = columns.join(",");

  const body = rows
    .map((row) =>
      columns.map((col) => escapeCsvValue(row[col])).join(",")
    )
    .join("\n");

  const csvContent = `${header}\n${body}`;

  // BOM para que Excel reconozca acentos correctamente
  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  const fileName = `${report.title
    .toLowerCase()
    .replace(/\s+/g, "-")}-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;

  link.href = url;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};