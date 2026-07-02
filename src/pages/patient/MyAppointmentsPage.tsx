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
        <p style={styles.loadingText}>Cargando citas...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Mis Citas</h1>
        <p style={styles.subtitle}>
          Consulta y administra todas tus citas odontológicas.
        </p>
      </div>

      <div style={styles.content}>
        {appointments.length === 0 ? (
          <div style={styles.emptyCard}>
            <h3 style={styles.emptyTitle}>No tienes citas registradas</h3>
            <p style={styles.emptyText}>
              Cuando agendes una cita aparecerá en esta sección.
            </p>
          </div>
        ) : (
          appointments.map((appointment) => (
            <div key={appointment.id} style={styles.cardWrapper}>
              <AppointmentCardComponent appointment={appointment} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyAppointmentsPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "#FFF7FA",
    padding: "32px",
  },

  header: {
    marginBottom: "30px",
  },

  title: {
    color: "#7B1E3A",
    fontSize: "32px",
    fontWeight: 700,
    margin: 0,
  },

  subtitle: {
    color: "#666",
    fontSize: "15px",
    marginTop: "8px",
  },

  content: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  cardWrapper: {
    background: "#FFFFFF",
    borderRadius: "18px",
    padding: "18px",
    boxShadow: "0 8px 25px rgba(0,0,0,.08)",
    border: "1px solid #F1D9E2",
  },

  emptyCard: {
    background: "#FFFFFF",
    borderRadius: "18px",
    padding: "40px",
    textAlign: "center",
    border: "1px solid #F1D9E2",
    boxShadow: "0 8px 25px rgba(0,0,0,.08)",
  },

  emptyTitle: {
    color: "#7B1E3A",
    marginBottom: "10px",
    fontSize: "22px",
  },

  emptyText: {
    color: "#666",
    fontSize: "15px",
  },

  loadingContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#FFF7FA",
  },

  loadingText: {
    color: "#7B1E3A",
    fontSize: "18px",
    fontWeight: 600,
  },
};