import { useEffect, useState } from "react";

import type { Patient } from "../../interfaces/patient.interfaces";

import {
  getPatients,
  deletePatient,
} from "../../services/patient.services";

const ManagePatientsPage = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const data = await getPatients();
      setPatients(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("¿Eliminar paciente?");
    if (!confirmDelete) return;

    await deletePatient(id);
    loadPatients();
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Gestión de Pacientes
          </h1>

          <p style={styles.subtitle}>
            Administra y controla todos los pacientes registrados en el sistema
          </p>
        </div>
      </div>

      {/* LOADING */}
      {loading ? (
        <div style={styles.loading}>
          Cargando pacientes...
        </div>
      ) : (
        <div style={styles.grid}>
          {patients.map((p) => (
            <div
              key={p.id}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* AVATAR */}
              <div style={styles.avatar}>
                {p.user?.name?.charAt(0).toUpperCase()}
              </div>

              {/* INFO */}
              <div style={styles.info}>
                <h3 style={styles.name}>
                  {p.user?.name}
                </h3>

                <p style={styles.email}>
                  {p.user?.email}
                </p>

                <div style={styles.details}>
                  <span>{p.phone || "Sin teléfono"}</span>
                  <span>{p.gender || "N/A"}</span>
                </div>
              </div>

              {/* ACTION */}
              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(p.id)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#5A1028";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#7B1E3A";
                }}
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManagePatientsPage;

/* =========================
   STYLES UNIFICADOS
========================= */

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

  loading: {
    padding: "20px",
    fontSize: "16px",
    color: "#7B1E3A",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "18px",
  },

  card: {
    background: "#FFFFFF",
    borderRadius: "18px",
    padding: "18px",
    border: "1px solid rgba(123,30,58,.10)",
    boxShadow: "0 10px 25px rgba(123,30,58,.08)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    transition: "all .25s ease",
  },

  avatar: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    background: "#7B1E3A",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: 700,
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  name: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 700,
    color: "#333",
  },

  email: {
    margin: 0,
    fontSize: "14px",
    color: "#777",
  },

  details: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    color: "#555",
    marginTop: "6px",
  },

  deleteBtn: {
    marginTop: "10px",
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#7B1E3A",
    color: "#FFFFFF",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all .25s ease",
  },
};