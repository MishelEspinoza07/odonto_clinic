import type { Report } from "../interfaces/report.interfaces";

/*
|--------------------------------------------------------------------------
| MOCK REPORTS
|--------------------------------------------------------------------------
*/

let reports: Report[] = [
  {
    id: 1,
    title: "Reporte de Citas",
    type: "appointments",
    generatedAt: "2026-05-20",
    generatedBy: "Administrador",
    totalRecords: 45,
  },

  {
    id: 2,
    title: "Reporte de Pagos",
    type: "payments",
    generatedAt: "2026-05-18",
    generatedBy: "Administrador",
    totalRecords: 20,
  },

  {
    id: 3,
    title: "Reporte de Pacientes",
    type: "patients",
    generatedAt: "2026-05-15",
    generatedBy: "Administrador",
    totalRecords: 80,
  },
];

/*
|--------------------------------------------------------------------------
| GET REPORTS
|--------------------------------------------------------------------------
*/

export const getReports = async (): Promise<Report[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(reports);
    }, 500);
  });
};

/*
|--------------------------------------------------------------------------
| GENERATE REPORT
|--------------------------------------------------------------------------
*/

export const generateReport = async (
  type: Report["type"]
): Promise<Report> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newReport: Report = {
        id: Date.now(),

        title: `Reporte de ${type}`,

        type,

        generatedAt: new Date().toISOString(),

        generatedBy: "Administrador",

        totalRecords: Math.floor(Math.random() * 100),
      };

      reports.unshift(newReport);

      resolve(newReport);
    }, 800);
  });
};