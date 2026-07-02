
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getMyProfile } from "../../services/user.service";

type UserProfile = {
  id: number;
  name: string;
  email: string;
  patient?: {
    phone?: string;
    age?: number;
  };
  dentist?: {
    specialty?: string;
    yearsExperience?: number;
  };
};

const ProfilePage = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const base = location.pathname.startsWith("/dentist")
    ? "/dentist"
    : "/patient";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getMyProfile();
        setUser(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Cargando perfil...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>No se pudo cargar el perfil.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.title}>Mi Perfil</h1>
          <p style={styles.subtitle}>Consulta tu información personal.</p>
        </div>

        <button
          style={styles.editBtn}
          onClick={() => navigate(`${base}/profile/edit`)}
        >
          Editar perfil
        </button>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.avatar}>
            {(user.name?.[0] || "U").toUpperCase()}
          </div>

          <div>
            <h2 style={styles.name}>{user.name}</h2>
            <p style={styles.role}>
              {user.dentist ? "Dentista" : "Paciente"}
            </p>
          </div>
        </div>

        <div style={styles.info}>
          <div style={styles.row}>
            <span style={styles.label}>Correo electrónico</span>
            <span style={styles.value}>{user.email}</span>
          </div>

          {user.patient && (
            <>
              <div style={styles.row}>
                <span style={styles.label}>Teléfono</span>
                <span style={styles.value}>
                  {user.patient.phone || "No registrado"}
                </span>
              </div>

              <div style={styles.row}>
                <span style={styles.label}>Edad</span>
                <span style={styles.value}>
                  {user.patient.age ? `${user.patient.age} años` : "No registrada"}
                </span>
              </div>
            </>
          )}

          {user.dentist && (
            <>
              <div style={styles.row}>
                <span style={styles.label}>Especialidad</span>
                <span style={styles.value}>
                  {user.dentist.specialty || "No registrada"}
                </span>
              </div>

              <div style={styles.row}>
                <span style={styles.label}>Experiencia</span>
                <span style={styles.value}>
                  {user.dentist.yearsExperience
                    ? `${user.dentist.yearsExperience} años`
                    : "No registrada"}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  pageHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    margin: 0,
    fontSize: "36px",
    color: "#7B1E3A",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "6px",
    color: "#666",
    fontSize: "15px",
  },

  loadingContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "80px",
  },

  loadingText: {
    color: "#7B1E3A",
    fontWeight: 600,
    fontSize: "18px",
  },

  card: {
    background: "#FFFFFF",
    borderRadius: "18px",
    padding: "30px",
    border: "1px solid #F2DDE5",
    boxShadow: "0 8px 24px rgba(0,0,0,.06)",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    borderBottom: "1px solid #F2DDE5",
    paddingBottom: "20px",
    marginBottom: "25px",
  },

  avatar: {
    width: "85px",
    height: "85px",
    borderRadius: "50%",
    background: "#7B1E3A",
    color: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "34px",
    fontWeight: 700,
  },

  name: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "30px",
    fontWeight: 700,
  },

  role: {
    marginTop: "6px",
    color: "#666",
    fontSize: "15px",
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 18px",
    background: "#FFF7FA",
    border: "1px solid #F2DDE5",
    borderRadius: "12px",
  },

  label: {
    color: "#7B1E3A",
    fontWeight: 600,
  },

  value: {
    color: "#444",
    fontWeight: 500,
  },

  editBtn: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "12px 20px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: 600,
  },
};