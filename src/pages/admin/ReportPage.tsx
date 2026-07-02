import { useEffect, useState } from "react";

import type { Report } from "../../interfaces/report.interfaces";

import {
  getReports,
  generateReport,
} from "../../services/report.service";

import ReportCard from "../../components/admin/ReportCard";

const ReportsPage = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    const data = await getReports();
    setReports(data);
  };

  const handleGenerate = async (type: Report["type"]) => {
    try {
      setLoading(true);

      await generateReport(type);
      await loadReports();

      alert("Reporte generado correctamente");
    } catch (error) {
      console.error(error);
      alert("Error al generar el reporte");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (report: Report) => {
    alert(`Descargando: ${report.title}`);
  };

  return (
    <div style={styles.container}>
      
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Reportes</h1>
          <p style={styles.subtitle}>
            Generación y descarga de reportes administrativos
          </p>
        </div>
      </div>

      {/* ACTIONS */}
      <div style={styles.actions}>
        <button
          style={styles.actionBtn}
          onClick={() => handleGenerate("appointments")}
        >
          Reporte de Citas
        </button>

        <button
          style={styles.actionBtn}
          onClick={() => handleGenerate("payments")}
        >
          Reporte de Pagos
        </button>

        <button
          style={styles.actionBtn}
          onClick={() => handleGenerate("patients")}
        >
          Reporte de Pacientes
        </button>

        <button
          style={styles.actionBtn}
          onClick={() => handleGenerate("inventory")}
        >
          Reporte de Inventario
        </button>
      </div>

      {/* LOADING */}
      {loading && (
        <div style={styles.loading}>
          Generando reporte...
        </div>
      )}

      {/* LIST */}
      <div style={styles.list}>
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

  loading: {
    textAlign: "center",
    padding: "12px",
    color: "var(--text-muted)",
  },

  button: {
    background: "var(--primary)",
    color: "var(--white)",  
},  
 }

export default ReportsPage;