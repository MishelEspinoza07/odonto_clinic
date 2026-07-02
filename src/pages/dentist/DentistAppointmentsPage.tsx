import { useEffect, useState } from "react";
import {
  getAppointmentsByDentist,
  updateAppointmentStatus,
} from "../../services/appointment.service";
import type { Appointment } from "../../interfaces/appointment.interfaces";

const DentistAppointmentsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const loadAppointments = async () => {
    const data = await getAppointmentsByDentist();
    setAppointments(data);
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const changeStatus = async (
    id: number,
    status: "CONFIRMED" | "CANCELLED" | "COMPLETED"
  ) => {
    try {
      await updateAppointmentStatus(id, status);
      await loadAppointments();
    } catch (error: any) {
      console.log(error);
      console.log(error.response);
      console.log(error.response?.data);

      alert(error.response?.data?.message);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "#D4A017";

      case "CONFIRMED":
        return "#16A34A";

      case "CANCELLED":
        return "#DC2626";

      case "COMPLETED":
        return "#2563EB";

      default:
        return "#6B7280";
    }
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}

      <div style={styles.header}>
        <h1 style={styles.title}>
          Gestión de Citas
        </h1>

        <p style={styles.subtitle}>
          Administra las solicitudes y el estado de las citas de tus pacientes.
        </p>
      </div>

      {/* LISTADO */}

      <div style={styles.grid}>
        {appointments.length === 0 ? (
          <div style={styles.empty}>
            No existen citas registradas.
          </div>
        ) : (
          appointments.map((appointment) => (
            <div
              key={appointment.id}
              style={styles.card}
            >
              <div style={styles.cardHeader}>
                <h3 style={styles.name}>
                  {appointment.patient?.user.name}
                </h3>

                <span
                  style={{
                    ...styles.status,
                    background: getStatusColor(
                      appointment.status
                    ),
                  }}
                >
                  {appointment.status}
                </span>
              </div>

              <div style={styles.info}>
                <div>
                  <strong>Fecha</strong>
                  <span>{appointment.date}</span>
                </div>

                <div>
                  <strong>Hora</strong>
                  <span>{appointment.time}</span>
                </div>

                <div>
                  <strong>Motivo</strong>
                  <span>
                    {appointment.reason || "Consulta"}
                  </span>
                </div>
              </div>

              <div style={styles.actions}>
                {appointment.status === "PENDING" && (
                  <>
                    <button
                      style={styles.confirmButton}
                      onClick={() =>
                        changeStatus(
                          appointment.id,
                          "CONFIRMED"
                        )
                      }
                    >
                      Confirmar
                    </button>

                    <button
                      style={styles.cancelButton}
                      onClick={() =>
                        changeStatus(
                          appointment.id,
                          "CANCELLED"
                        )
                      }
                    >
                      Cancelar
                    </button>
                  </>
                )}

                {appointment.status ===
                  "CONFIRMED" && (
                  <button
                    style={styles.completeButton}
                    onClick={() =>
                      changeStatus(
                        appointment.id,
                        "COMPLETED"
                      )
                    }
                  >
                    Finalizar cita
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DentistAppointmentsPage;
const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "#FFF7FA",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  },

  header: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "20px",
    padding: "28px 32px",
    boxShadow: "0 12px 28px rgba(0,0,0,.08)",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "30px",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "10px",
    color: "#666",
    fontSize: "15px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: "24px",
  },

  card: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "18px",
    padding: "22px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    boxShadow: "0 8px 22px rgba(0,0,0,.07)",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
  },

  name: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "22px",
    fontWeight: 700,
  },

  status: {
    color: "#FFFFFF",
    padding: "8px 16px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: ".5px",
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  actions: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "8px",
  },

  empty: {
    background: "#FFFFFF",
    border: "2px dashed #E7CAD5",
    borderRadius: "18px",
    padding: "50px",
    textAlign: "center",
    color: "#7B1E3A",
    fontWeight: 600,
    fontSize: "16px",
  },

  confirmButton: {
    flex: 1,
    background: "#16A34A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14px",
    transition: ".25s",
  },

  cancelButton: {
    flex: 1,
    background: "#DC2626",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14px",
    transition: ".25s",
  },

  completeButton: {
    width: "100%",
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "13px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14px",
    transition: ".25s",
  },
};
