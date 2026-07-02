import { useEffect, useState } from "react";

import type {
  Appointment,
} from "../../interfaces/appointment.interfaces";

import {
  getConfirmedAppointmentsAdmin,
  deleteAppointment,
} from "../../services/appointment.service";

const ManageAppointmentsPage = () => {
  const [appointments, setAppointments] =
    useState<Appointment[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const data =
        await getConfirmedAppointmentsAdmin();

      setAppointments(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete =
    async (id: number) => {
      const confirmDelete =
        window.confirm(
          "¿Desea eliminar esta cita?"
        );

      if (!confirmDelete) return;

      try {
        await deleteAppointment(id);
        loadAppointments();
      } catch (error) {
        console.error(error);
        alert("No se pudo eliminar la cita");
      }
    };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "#D97706";
      case "CONFIRMED":
        return "#7B1E3A";
      case "COMPLETED":
        return "#15803D";
      case "CANCELLED":
        return "#B91C1C";
      default:
        return "#6B7280";
    }
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Citas Confirmadas
          </h1>

          <p style={styles.subtitle}>
            Gestión y visualización de todas las citas del sistema
          </p>
        </div>
      </div>

      {/* TABLE */}
      <div style={styles.tableCard}>

        {loading ? (
          <p style={styles.loading}>Cargando...</p>
        ) : appointments.length === 0 ? (
          <p>No existen citas registradas.</p>
        ) : (
          <table style={styles.table}>

            <thead>
              <tr>
                <th style={styles.th}>Paciente</th>
                <th style={styles.th}>Dentista</th>
                <th style={styles.th}>Fecha</th>
                <th style={styles.th}>Hora</th>
                <th style={styles.th}>Estado</th>
                <th style={styles.th}>Acción</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appointment) => (
                <tr
                  key={appointment.id}
                  style={styles.row}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#FAF5F7")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#FFFFFF")
                  }
                >

                  <td style={styles.td}>
                    {appointment.patient?.user.name}
                  </td>

                  <td style={styles.td}>
                    {appointment.dentist?.user.name}
                  </td>

                  <td style={styles.td}>
                    {appointment.date}
                  </td>

                  <td style={styles.td}>
                    {appointment.time}
                  </td>

                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.badge,
                        background: getStatusColor(
                          appointment.status
                        ),
                      }}
                    >
                      {appointment.status}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <button
                      style={styles.deleteButton}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#5A1028";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#7B1E3A";
                      }}
                      onClick={() =>
                        handleDelete(appointment.id)
                      }
                    >
                      Eliminar
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>
    </div>
  );
};

export default ManageAppointmentsPage;
const styles: Record<string, React.CSSProperties> = {

  container: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    padding: "10px",
    background: "#F8F5F6",
    minHeight: "100vh",
  },

  header: {
    background: "#FFFFFF",
    borderRadius: "22px",
    padding: "28px 32px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.10)",
  },

  title: {
    margin: 0,
    fontSize: "30px",
    fontWeight: 700,
    color: "#7B1E3A",
  },

  subtitle: {
    marginTop: "8px",
    fontSize: "15px",
    color: "#666",
  },

  tableCard: {
    background: "#FFFFFF",
    padding: "28px",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.08)",
    overflowX: "auto",
  },

  loading: {
    color: "#7B1E3A",
    fontWeight: 500,
  },

  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: 0,
    fontSize: "15px",
  },

  th: {
    background: "#F8EEF2",
    color: "#7B1E3A",
    padding: "16px",
    textAlign: "left",
    fontWeight: 700,
    fontSize: "14px",
    borderBottom: "2px solid #E6D6DC",
  },

  td: {
    padding: "16px",
    borderBottom: "1px solid #EFEFEF",
    color: "#444",
  },

  row: {
    transition: "all .2s ease",
  },

  badge: {
    color: "#FFFFFF",
    padding: "6px 12px",
    borderRadius: "30px",
    fontSize: "12px",
    fontWeight: 600,
  },

  deleteButton: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    transition: "0.2s",
  },
};