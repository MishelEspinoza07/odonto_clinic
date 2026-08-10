
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import type { Dentist } from "../../interfaces/dentist.interfaces";
import { getDentistById } from "../../services/dentist.service";

const DentistDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dentist, setDentist] = useState<Dentist | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDentist = async () => {
      try {
        if (!id) return;

        const dentistId = Number(id);

        if (isNaN(dentistId)) return;

        const data = await getDentistById(dentistId);
        setDentist(data);
      } catch {
        setDentist(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDentist();
  }, [id]);

  if (loading) {
    return (
      <p
        style={{
          color: "var(--primary)",
          padding: "20px",
        }}
      >
        Cargando información...
      </p>
    );
  }

  if (!dentist) {
    return (
      <p
        style={{
          color: "var(--primary)",
          padding: "20px",
        }}
      >
        Odontólogo no encontrado
      </p>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.avatar} />

          <div>
            <h2 style={styles.name}>
              {dentist.user?.name}
            </h2>

            <p style={styles.specialty}>
              {dentist.specialty || "Sin especialidad"}
            </p>
          </div>
        </div>

        <div style={styles.badges}>
          {dentist.location && (
            <span style={styles.badge}>
              📍 {dentist.location}
            </span>
          )}

          <span style={styles.badge}>
            🎓 {dentist.yearOfExperience ?? 0} años de experiencia
          </span>

          {dentist.licenseNumber && (
            <span style={styles.badge}>
              🪪 Licencia: {dentist.licenseNumber}
            </span>
          )}

          {dentist.phone && (
            <span style={styles.badge}>
              📞 {dentist.phone}
            </span>
          )}
        </div>

        <p style={styles.description}>
          {dentist.description ||
            "Este odontólogo aún no agregó una descripción."}
        </p>

        <div style={styles.actions}>
          <button
            style={styles.primaryBtn}
            onClick={() =>
              navigate(
                `/patient/book-appointment/${dentist.id}`
              )
            }
          >
            Reservar cita
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => navigate(-1)}
          >
            Volver
          </button>
        </div>
      </div>
    </div>
  );
};

export default DentistDetailsPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "20px",
    background: "var(--background)",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "100%",
    maxWidth: "520px",
    background: "var(--white)",
    border: "1px solid var(--secondary)",
    borderRadius: "16px",
    padding: "25px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  },

  header: {
    display: "flex",
    gap: "15px",
    marginBottom: "15px",
    alignItems: "center",
  },

  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "var(--primary)",
  },

  name: {
    margin: 0,
    color: "var(--primary)",
  },

  specialty: {
    margin: 0,
    fontSize: "13px",
    color: "var(--text)",
  },

  badges: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "15px",
  },

  badge: {
    fontSize: "12px",
    padding: "5px 10px",
    background: "var(--background)",
    border: "1px solid var(--secondary)",
    borderRadius: "20px",
  },

  description: {
    fontSize: "14px",
    color: "var(--text)",
    marginBottom: "20px",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

  primaryBtn: {
    flex: 1,
    background: "var(--primary)",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  secondaryBtn: {
    flex: 1,
    background: "transparent",
    border: "1px solid var(--secondary)",
    color: "var(--text)",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
