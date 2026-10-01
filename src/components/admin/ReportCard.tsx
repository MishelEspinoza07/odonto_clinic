import type { Report } from "../../interfaces/report.interfaces";

interface Props {
  report: Report;
  onDownload: () => void;
}

const SUMMARY_LABELS: Record<string, string> = {
  totalRecaudado: "Recaudado", 
  totalPendiente: "Pendiente", 
  totalAprobados: "Aprobados",
  totalPendientes: "Pendientes", 
  bajoStock: "Bajo stock", 
  PENDING: "Pendientes", 
  CONFIRMED: "Confirmadas", 
  COMPLETE: "Completadas",
  CANCELLED: "Canceladas",
};

const MONEY_KEYS = ["totalRecaudado", "totalPendiente"];

const formatSummaryLabel = (key: string) => SUMMARY_LABELS[key] || key;

const formatSummaryValue = (key: string, value: unknown) => 
  MONEY_KEYS.includes(key)
  ? `$${Number( value).toFixed(2)}`
  : String(value);

const ReportCard = ({ report, onDownload }: Props) => {
  return (
    <div style={styles.card}>
      <div style={styles.content}>
        <h3 style={styles.title}>{report.title}</h3>

        <p style={styles.text}>
          Generado:{" "}
          {new Date(report.generatedAt).toLocaleDateString()}
        </p>

        <p style={styles.text}>
          Registros: {report.totalRecords}
        </p>

        <p style={styles.text}>
          Generado por: {report.generatedBy}
        </p>

        {report.data.summary && (
          <div style={styles.summaryRow}>
            {Object.entries(report.data.summary).map(([key, value]) => (
              <span key={key} style={styles.summaryChip}>
                {formatSummaryLabel(key)}:{" "}
                <strong>{formatSummaryValue(key, value)}</strong>
              </span>
            ))}
          </div>
        )}
      </div>

      <button style={styles.button} onClick={onDownload}>
        Descargar
      </button>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "var(--white)",
    border: "1px solid var(--secondary)",
    borderLeft: "4px solid var(--primary)",
    borderRadius: "14px",
    padding: "16px 18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
    transition: "all 0.2s ease",
  },

  content: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  title: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 700,
    color: "var(--primary)",
  },

  text: {
    margin: 0,
    fontSize: "13.5px",
    color: "var(--text)",
    opacity: 0.85,
  },

  summaryRow: {
    display: "flex",
    flexWrap: "wrap", 
    gap: "8px", 
    marginTop: "4px"
  }, 

  summaryChip: {
    background: "var(--secondary, #F1E3E7)",
    color: "var (--primary)", 
    fontSize: "12.5 px",
    padding: "4px 10px",
    borderRadius: "999px",
  },

  button: {
    background: "var(--primary)",
    color: "var(--white)",
    border: "none",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13px",
    transition: "0.2s ease",
  },
};

export default ReportCard;