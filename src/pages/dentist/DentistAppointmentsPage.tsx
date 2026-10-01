
import { useEffect, useState } from "react";
import {
  getAppointmentsByDentist,
  updateAppointmentStatus,
} from "../../services/appointment.service";
import type { Appointment } from "../../interfaces/appointment.interfaces";
import { IconCalendar, IconClock } from "../../components/icons/Icons";

const DentistAppointmentsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const loadAppointments = async () => {
    try {
      const data = await getAppointmentsByDentist();
      setAppointments(data);
    } catch (error) {
      console.error(error);
    }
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
      console.error(error);
      alert(
        error?.response?.data?.message ||
          "No se pudo actualizar el estado de la cita."
      );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "#B98400";

      case "CONFIRMED":
        return "#15803D";

      case "CANCELLED":
        return "#B91C1C";

      case "COMPLETED":
        return "#5A1028";

      default:
        return "#6B7280";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "PENDING":
        return "Pendiente";
      case "CONFIRMED":
        return "Confirmada";
      case "CANCELLED":
        return "Cancelada";
      case "COMPLETED":
        return "Completada";
      default:
        return status;
    }
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.headerIcon}>
          <IconCalendar size={22} color="#FFFFFF" />
        </div>

        <div>
          <h1 style={styles.title}>Gestión de citas</h1>

          <p style={styles.subtitle}>
            Administra las solicitudes y el estado de las citas de tus
            pacientes.
          </p>
        </div>
      </div>

      {/* CONTADOR */}
      <div style={styles.summaryCard}>
        <div style={styles.summaryIcon}>
          <IconCalendar size={19} color="#7B1E3A" />
        </div>

        <div>
          <span style={styles.summaryLabel}>Citas registradas</span>
          <strong style={styles.summaryValue}>{appointments.length}</strong>
        </div>
      </div>

      {/* LISTADO */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>Mis citas</h2>
            <p style={styles.sectionSubtitle}>
              Consulta y administra las citas de tus pacientes.
            </p>
          </div>
        </div>

        {appointments.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>
              <IconCalendar size={30} color="#B98498" />
            </div>

            <p style={styles.emptyTitle}>No hay citas registradas</p>

            <p style={styles.emptyText}>
              Actualmente no existen citas disponibles para gestionar.
            </p>
          </div>
        ) : (
          <div style={styles.grid}>
            {appointments.map((appointment) => (
              <div key={appointment.id} style={styles.card}>
                {/* CABECERA DE LA CITA */}
                <div style={styles.cardHeader}>
                  <div>
                    <span style={styles.patientLabel}>Paciente</span>

                    <h3 style={styles.name}>
                      {appointment.patient?.user.name || "Paciente"}
                    </h3>
                  </div>

                  <span
                    style={{
                      ...styles.status,
                      background: getStatusColor(appointment.status),
                    }}
                  >
                    {getStatusLabel(appointment.status)}
                  </span>
                </div>

                <div style={styles.divider} />

                {/* INFORMACIÓN */}
                <div style={styles.info}>
                  <div style={styles.infoItem}>
                    <div style={styles.infoIcon}>
                      <IconCalendar size={16} color="#7B1E3A" />
                    </div>

                    <div style={styles.infoContent}>
                      <span style={styles.infoLabel}>Fecha</span>
                      <strong style={styles.infoValue}>
                        {appointment.date}
                      </strong>
                    </div>
                  </div>

                  <div style={styles.infoItem}>
                    <div style={styles.infoIcon}>
                      <IconClock size={16} color="#7B1E3A" />
                    </div>

                    <div style={styles.infoContent}>
                      <span style={styles.infoLabel}>Hora</span>
                      <strong style={styles.infoValue}>
                        {appointment.time}
                      </strong>
                    </div>
                  </div>

                  <div style={styles.infoItem}>
                    <div style={styles.infoIcon}>
                      <span style={styles.reasonIcon}>R</span>
                    </div>

                    <div style={styles.infoContent}>
                      <span style={styles.infoLabel}>Motivo</span>
                      <strong style={styles.infoValue}>
                        {appointment.reason || "Consulta"}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* ACCIONES */}
                {(appointment.status === "PENDING" ||
                  appointment.status === "CONFIRMED") && (
                  <>
                    <div style={styles.divider} />

                    <div style={styles.actions}>
                      {appointment.status === "PENDING" && (
                        <>
                          <button
                            type="button"
                            style={styles.confirmButton}
                            onClick={() =>
                              changeStatus(
                                appointment.id,
                                "CONFIRMED"
                              )
                            }
                          >
                            Confirmar cita
                          </button>

                          <button
                            type="button"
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

                      {appointment.status === "CONFIRMED" && (
                        <button
                          type="button"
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
                  </>
                )}
              </div>
            ))}
          </div>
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
    padding: "28px 32px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  header: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "20px",
    padding: "24px 28px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 10px 28px rgba(123,30,58,.08)",
  },

  headerIcon: {
    width: "44px",
    height: "44px",
    minWidth: "44px",
    borderRadius: "12px",
    background: "#7B1E3A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 8px 16px rgba(123,30,58,.22)",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "26px",
    fontWeight: 700,
  },

  subtitle: {
    margin: "6px 0 0",
    color: "#777",
    fontSize: "13.5px",
  },

  summaryCard: {
    width: "fit-content",
    minWidth: "210px",
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "14px",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    boxShadow: "0 6px 18px rgba(123,30,58,.06)",
  },

  summaryIcon: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    background: "#F6E9ED",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  summaryLabel: {
    display: "block",
    color: "#999",
    fontSize: "11px",
    marginBottom: "2px",
  },

  summaryValue: {
    color: "#7B1E3A",
    fontSize: "18px",
    fontWeight: 700,
  },

  section: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  sectionHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitle: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "19px",
    fontWeight: 700,
  },

  sectionSubtitle: {
    margin: "4px 0 0",
    color: "#999",
    fontSize: "12.5px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "16px",
  },

  card: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "18px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    boxShadow: "0 8px 22px rgba(123,30,58,.07)",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
  },

  patientLabel: {
    display: "block",
    color: "#B98498",
    fontSize: "11px",
    fontWeight: 600,
    marginBottom: "3px",
    textTransform: "uppercase",
    letterSpacing: ".3px",
  },

  name: {
    margin: 0,
    color: "#5A1028",
    fontSize: "18px",
    fontWeight: 700,
  },

  status: {
    color: "#FFFFFF",
    padding: "6px 11px",
    borderRadius: "999px",
    fontSize: "10.5px",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },

  divider: {
    height: "1px",
    background: "#F5E9ED",
    width: "100%",
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  infoItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  infoIcon: {
    width: "32px",
    height: "32px",
    minWidth: "32px",
    borderRadius: "9px",
    background: "#F6E9ED",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  reasonIcon: {
    color: "#7B1E3A",
    fontSize: "12px",
    fontWeight: 700,
  },

  infoContent: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },

  infoLabel: {
    color: "#999",
    fontSize: "10.5px",
  },

  infoValue: {
    color: "#4B4B4B",
    fontSize: "13px",
    fontWeight: 600,
  },

  actions: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },

  confirmButton: {
    flex: 1,
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "11px 14px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "12.5px",
  },

  cancelButton: {
    flex: 1,
    background: "#FFFFFF",
    color: "#B91C1C",
    border: "1px solid #E9BABA",
    borderRadius: "10px",
    padding: "11px 14px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "12.5px",
  },

  completeButton: {
    width: "100%",
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "11px 14px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "12.5px",
  },

  empty: {
    background: "#FFFFFF",
    border: "1px dashed #D9AEBB",
    borderRadius: "18px",
    padding: "48px 20px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  emptyIcon: {
    width: "54px",
    height: "54px",
    borderRadius: "14px",
    background: "#F6E9ED",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    margin: "12px 0 4px",
    color: "#7B1E3A",
    fontSize: "15px",
    fontWeight: 700,
  },

  emptyText: {
    margin: 0,
    color: "#999",
    fontSize: "12.5px",
  },
};
