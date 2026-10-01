import { useEffect, useState } from "react";
import { getAppointmentsByPatient } from "../../services/appointment.service";
import type { Appointment } from "../../interfaces/appointment.interfaces";
import AppointmentCardComponent from "../../components/booking/AppointmentCardComponent";

const MyAppointmentsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const data = await getAppointmentsByPatient();
        setAppointments(data);
      } catch (error) {
        console.error("Error cargando citas", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingCard}>
          <div style={styles.loadingCircle} />
          <p style={styles.loadingText}>Cargando tus citas...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <p style={styles.eyebrow}>AGENDA ODONTOLÓGICA</p>

          <h1 style={styles.title}>Mis citas</h1>

          <p style={styles.subtitle}>
            Consulta y administra tus citas odontológicas.
          </p>
        </div>

        {appointments.length > 0 && (
          <div style={styles.appointmentCount}>
            <span style={styles.countNumber}>
              {appointments.length}
            </span>

            <span style={styles.countLabel}>
              {appointments.length === 1 ? "cita registrada" : "citas registradas"}
            </span>
          </div>
        )}
      </div>

      {/* CONTENIDO */}
      {appointments.length === 0 ? (
        <div style={styles.emptyCard}>
          <div style={styles.emptyIcon}>
            <span>+</span>
          </div>

          <h3 style={styles.emptyTitle}>
            No tienes citas registradas
          </h3>

          <p style={styles.emptyText}>
            Cuando agendes una cita odontológica aparecerá aquí.
          </p>
        </div>
      ) : (
        <div style={styles.content}>
          {appointments.map((appointment) => (
            <AppointmentCardComponent
              key={appointment.id}
              appointment={appointment}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointmentsPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "#FFF7FA",
    padding: "32px 40px 50px",
    boxSizing: "border-box",
  },

  /* =========================
     HEADER
  ========================= */

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "28px",
    padding: "24px 28px",
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "18px",
    boxShadow: "0 8px 24px rgba(123, 30, 58, 0.06)",
  },

  eyebrow: {
    margin: "0 0 5px",
    color: "#B98498",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1px",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "28px",
    fontWeight: 700,
    lineHeight: 1.2,
  },

  subtitle: {
    margin: "7px 0 0",
    color: "#6B7280",
    fontSize: "14px",
  },

  appointmentCount: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#FFF7FA",
    border: "1px solid #F2DDE5",
    borderRadius: "12px",
    padding: "10px 14px",
    whiteSpace: "nowrap",
  },

  countNumber: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "32px",
    height: "32px",
    borderRadius: "9px",
    background: "#7B1E3A",
    color: "#FFFFFF",
    fontSize: "14px",
    fontWeight: 700,
  },

  countLabel: {
    color: "#5A1028",
    fontSize: "12px",
    fontWeight: 600,
  },

  /* =========================
     CITAS
  ========================= */

  content: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
    gap: "18px",
    alignItems: "start",
  },

  /* =========================
     SIN CITAS
  ========================= */

  emptyCard: {
    background: "#FFFFFF",
    border: "1px dashed #D9AEBB",
    borderRadius: "18px",
    padding: "55px 30px",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(123, 30, 58, 0.05)",
  },

  emptyIcon: {
    width: "48px",
    height: "48px",
    margin: "0 auto 15px",
    borderRadius: "14px",
    background: "#F6E9ED",
    color: "#7B1E3A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "25px",
    fontWeight: 400,
  },

  emptyTitle: {
    margin: 0,
    color: "#5A1028",
    fontSize: "18px",
    fontWeight: 700,
  },

  emptyText: {
    margin: "8px 0 0",
    color: "#888",
    fontSize: "13px",
  },

  /* =========================
     LOADING
  ========================= */

  loadingContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#FFF7FA",
  },

  loadingCard: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "16px",
    padding: "28px 40px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    boxShadow: "0 8px 24px rgba(123, 30, 58, 0.06)",
  },

  loadingCircle: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    border: "3px solid #F2DDE5",
    borderTop: "3px solid #7B1E3A",
  },

  loadingText: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "14px",
    fontWeight: 600,
  },
};