import { useContext, useState } from "react";

import type { Report, ReportType } from "../../interfaces/report.interfaces";

import {
  generateReport, downloadReportAsCsv
} from "../../services/report.service";

import { AuthContext } from "../../context/AuthContext";

import ReportCard from "../../components/admin/ReportCard";

const REPORT_OPTIONS: { type: ReportType; label: string }[] = [
  { type: "dentists", label: "Reporte de Odontólogos" },
  { type: "patients" as ReportType, label: "Reporte de Pacientes" },
  { type: "appointments" as ReportType, label: "Reporte de Citas" },
  { type: "payments" as ReportType, label: "Reporte de Pagos" },
  { type: "inventory" as ReportType, label: "Reporte de Inventario" },
];

const ReportsPage = () => {
  const {user} = useContext(AuthContext);
  const [reports, setReports] = useState<Report[]>([]);
  const [loadingType, setLoadingType] = useState <ReportType | null>(null);

  const handleGenerate = async (type: ReportType) => {
    try {
      setLoadingType(type);

      const report = await generateReport(
        type,
        user?.name || "Administrador"
      );

      setReports((prev) => [report, ...prev]);
    } catch (error) {
      console.error(error);
      alert("Error al generar el reporte");
    } finally {
      setLoadingType(null);
    }
  };

  const handleDownload = (report: Report) => {
    downloadReportAsCsv(report);
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Reportes</h1>
          <p style={styles.subtitle}>
            Generación y descarga de reportes administrativos, con datos
            reales del sistema.
          </p>
        </div>
      </div>

      {/* ACTIONS */}
      <div style={styles.actions}>
        {REPORT_OPTIONS.map((option) => (
          <button
            key={option.type}
            style={styles.actionBtn}
            onClick={() => handleGenerate(option.type)}
            disabled={loadingType !== null}
          >
            {loadingType === option.type
              ? "Generando..."
              : option.label}
          </button>
        ))}
      </div>

      {/* LIST */}
      <div style={styles.list}>
        {reports.length === 0 && loadingType === null && (
          <div style={styles.empty}>
            Todavía no generaste ningún reporte. Elige una opción arriba
            para traer los datos reales del sistema.
          </div>
        )}

        {reports.map((report) => (
          <ReportCard
            key={report.id}
            report={report}
            onDownload={() => handleDownload(report)}
          />
        ))}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: 700,
    color: "var(--primary)",
  },

  subtitle: {
    margin: "4px 0 0",
    fontSize: "14px",
    color: "var(--text-muted)",
  },

  actions: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "12px",
  },

  actionBtn: {
    background: "var(--primary)",
    color: "var(--white)",
    border: "none",
    padding: "12px 14px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13.5px",
    transition: "0.2s ease",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  
  empty: {
    textAlign: "center",
    padding: "30px",
    color: "var(--text-muted)",
    background: "var(--white)",
    border: "1px dashed var(--secondary, #E6D6DA)",
    borderRadius: "14px",
  },

  button: {
    background: "var(--primary)",
    color: "var(--white)",  
},  
 };
export default ReportsPage;