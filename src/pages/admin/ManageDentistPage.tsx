import { useEffect, useState } from "react";

import type { Dentist } from "../../interfaces/dentist.interfaces";

import {
  getDentists,
  getPendingDentists,
  approveDentist,
  rejectDentist,
} from "../../services/dentist.service";

const ManageDentistsPage = () => {
  const [approvedDentists, setApprovedDentists] =
    useState<Dentist[]>([]);

  const [pendingDentists, setPendingDentists] =
    useState<Dentist[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadDentists();
  }, []);

  const loadDentists = async () => {
    try {
      const approved = await getDentists();
      const pending = await getPendingDentists();

      setApprovedDentists(approved);
      setPendingDentists(pending);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await approveDentist(id);
      await loadDentists();
    } catch (error) {
      console.error(error);
    }
  };

  const handleReject = async (id: number) => {
    try {
      await rejectDentist(id);
      await loadDentists();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Gestión de Dentistas
          </h1>

          <p style={styles.subtitle}>
            Administración de odontólogos registrados en el sistema
          </p>
        </div>
      </div>

      {/* PENDIENTES */}
      <div style={styles.tableCard}>
        <h3 style={styles.tableTitle}>
          Solicitudes Pendientes
        </h3>

        {pendingDentists.length === 0 ? (
          <p>No existen solicitudes pendientes</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Nombre</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Especialidad</th>
                <th style={styles.th}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {pendingDentists.map((dentist) => (
                <tr
                  key={dentist.id}
                  style={styles.row}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#FAF5F7")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#FFFFFF")
                  }
                >
                  <td style={styles.td}>{dentist.user?.name}</td>
                  <td style={styles.td}>{dentist.user?.email}</td>
                  <td style={styles.td}>{dentist.specialty || "-"}</td>

                  <td style={styles.td}>
                    <button
                      style={styles.approveButton}
                      onClick={() => handleApprove(dentist.id)}
                    >
                      Aprobar
                    </button>

                    <button
                      style={styles.rejectButton}
                      onClick={() => handleReject(dentist.id)}
                    >
                      Rechazar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
            {/* APROBADOS */}
      <div style={styles.tableCard}>
        <h3 style={styles.tableTitle}>
          Dentistas Aprobados
        </h3>

        {loading ? (
          <p>Cargando...</p>
        ) : approvedDentists.length === 0 ? (
          <p>No existen dentistas aprobados</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Nombre</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Especialidad</th>
                <th style={styles.th}>Licencia</th>
                <th style={styles.th}>Experiencia</th>
                <th style={styles.th}>Estado</th>
              </tr>
            </thead>

            <tbody>
              {approvedDentists.map((dentist) => (
                <tr
                  key={dentist.id}
                  style={styles.row}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#FAF5F7")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#FFFFFF")
                  }
                >
                  <td style={styles.td}>{dentist.user?.name}</td>
                  <td style={styles.td}>{dentist.user?.email}</td>
                  <td style={styles.td}>{dentist.specialty || "-"}</td>
                  <td style={styles.td}>{dentist.licenseNumber || "-"}</td>
                  <td style={styles.td}>{dentist.yearsExperience || 0} años</td>

                  <td style={styles.td}>
                    <span style={styles.statusApproved}>
                      {dentist.approvalStatus}
                    </span>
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

export default ManageDentistsPage;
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
    color: "#666",
    fontSize: "15px",
  },

  tableCard: {
    background: "#FFFFFF",
    padding: "28px",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.08)",
    overflowX: "auto",
  },

  tableTitle: {
    margin: "0 0 18px",
    color: "#7B1E3A",
    fontSize: "22px",
    fontWeight: 700,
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

  approveButton: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    fontWeight: 600,
    cursor: "pointer",
    marginRight: "10px",
    transition: "0.2s",
  },

  rejectButton: {
    background: "#FFFFFF",
    color: "#D32F2F",
    border: "2px solid #D32F2F",
    padding: "10px 18px",
    borderRadius: "10px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "0.2s",
  },

  statusApproved: {
    background: "#EAF8EF",
    color: "#16A34A",
    padding: "6px 14px",
    borderRadius: "30px",
    fontSize: "13px",
    fontWeight: 600,
  },
};