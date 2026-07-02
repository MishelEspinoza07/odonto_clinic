import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAppointmentById } from "../../services/appointment.service";
import type { Appointment } from "../../interfaces/appointment.interfaces";

const AppointmentDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        if (!id) return;

        const data = await getAppointmentById(Number(id));
        setAppointment(data);
      } catch {
        setAppointment(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointment();
  }, [id]);

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "PENDING":
        return "#d97706";
      case "CONFIRMED":
        return "#2563eb";
      case "COMPLETED":
        return "#15803d";
      case "CANCELLED":
        return "#b91c1c";
      default:
        return "var(--primary)";
    }
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        Cargando cita...
      </div>
    );
  }

  if (!appointment) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <p style={styles.errorText}>No se encontró la cita</p>

          <button style={styles.backBtn} onClick={() => navigate(-1)}>
            Volver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        {/* HEADER */}
        <div style={styles.header}>
          <h2 style={styles.title}>Detalle de Cita</h2>

          <span
            style={{
              ...styles.badge,
              background: getStatusColor(appointment.status),
            }}
          >
            {appointment.status}
          </span>
        </div>

        {/* INFO */}
        <div style={styles.info}>

          <div style={styles.row}>
            <span style={styles.label}>ID</span>
            <span style={styles.value}>{appointment.id}</span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Dentista</span>
            <span style={styles.value}>
              {appointment.dentist?.id ?? "N/A"}
            </span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Paciente</span>
            <span style={styles.value}>
              {appointment.patient?.id ?? "N/A"}
            </span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Fecha</span>
            <span style={styles.value}>{appointment.date}</span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Hora</span>
            <span style={styles.value}>{appointment.time}</span>
          </div>

        </div>

        {/* ACTION */}
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          Volver
        </button>

      </div>
    </div>
  );
};

export default AppointmentDetailsPage;
const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "20px",
    minHeight: "100vh",
    background: "var(--background)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },

  loading: {
    padding: "20px",
    color: "var(--primary)",
    fontWeight: 500,
  },

  card: {
    width: "100%",
    maxWidth: "520px",
    background: "white",
    border: "1px solid var(--border)",
    borderRadius: "16px",
    padding: "22px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    margin: 0,
    fontSize: "20px",
    fontWeight: 700,
    color: "var(--primary)",
  },

  badge: {
    padding: "6px 12px",
    borderRadius: "20px",
    color: "white",
    fontSize: "12px",
    fontWeight: 600,
    textTransform: "uppercase",
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "10px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid var(--border)",
  },

  label: {
    color: "var(--text-muted)",
    fontSize: "13px",
  },

  value: {
    color: "var(--text)",
    fontSize: "14px",
    fontWeight: 500,
  },

  backBtn: {
    marginTop: "10px",
    background: "var(--primary)",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    transition: "0.2s ease",
  },

  errorText: {
    color: "var(--primary)",
    fontWeight: 500,
  },
};