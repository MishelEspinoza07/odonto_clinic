import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import FloatingChatButton from "../../components/chatbot/FloatingChatButton";
import {
  IconSearch,
  IconCalendar,
  IconDocument,
  IconCard,
  IconPrescription,
  IconProfile,
  IconEdit,
  IconLogout,
} from "../../components/icons/Icons";

const PatientDashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  const options = [
    { title: "Buscar dentista", icon: IconSearch, path: "/patient/find-dentist" },
    { title: "Mis citas", icon: IconCalendar, path: "/patient/appointments" },
    { title: "Historial médico", icon: IconDocument, path: "/patient/medical-records" },
    { title: "Pagos", icon: IconCard, path: "/patient/payment/1" },
    { title: "Mis recetas", icon: IconPrescription, path: "/patient/prescriptions" },
    { title: "Mi perfil", icon: IconProfile, path: "/patient/profile" },
    // { title: "Editar perfil", icon: IconEdit, path: "/patient/profile/edit" },
  ];

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard del paciente</h1>
          <p style={styles.subtitle}>
            Bienvenido, <b>{user?.name}</b>
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={styles.logoutButton}
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "#5A1028")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.background = "#7B1E3A")
          }
        >
          <IconLogout size={16} color="white" />
          <span>Cerrar sesión</span>
        </button>
      </div>

      {/* INFO CARD */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Información del usuario</h2>

        <div style={styles.infoRow}>
          <span style={styles.label}>Email</span>
          <span style={styles.value}>{user?.email}</span>
        </div>

        <div style={styles.infoRow}>
          <span style={styles.label}>Rol</span>
          <span style={styles.value}>Paciente</span>
        </div>
      </div>

      {/* OPTIONS */}
      <div style={styles.grid}>
        {options.map((opt) => {
          const Icon = opt.icon;

          return (
            <div
              key={opt.path}
              onClick={() => navigate(opt.path)}
              style={styles.optionCard}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "#7B1E3A";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "#E6D6DA";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={styles.iconBox}>
                <Icon size={22} color="#7B1E3A" />
              </div>

              <div style={styles.optionTitle}>{opt.title}</div>
            </div>
          );
        })}
      </div>

      <FloatingChatButton />
    </div>
  );
};

export default PatientDashboardPage;

/* ===================== STYLES ===================== */

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    padding: "24px",
    background: "#FFF7FA",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
     gap: "20px",
    background: "#FFFFFF",
    padding: "28px 32px",
    borderRadius: "22px",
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
    margin: "4px 0 0",
    color: "#6B5B60",
    fontSize: "14px",
  },

  logoutButton: {
    backgroundColor: "#7B1E3A",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: 600,
    transition: "0.2s ease",
  },

  card: {
    backgroundColor: "white",
    border: "1px solid #E6D6DA",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 4px 14px rgba(123, 30, 58, 0.08)",
  },

  cardTitle: {
    margin: "0 0 12px",
    fontSize: "15px",
    fontWeight: 600,
    color: "#7B1E3A",
  },

  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderTop: "1px solid #F1E3E7",
  },

  label: {
    color: "#8A7A7F",
    fontSize: "13px",
  },

  value: {
    color: "#2E2E2E",
    fontSize: "14px",
    fontWeight: 500,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
  },

  optionCard: {
    backgroundColor: "white",
    border: "1px solid #E6D6DA",
    borderRadius: "16px",
    padding: "22px",
    cursor: "pointer",
    textAlign: "center",
    boxShadow: "0 3px 10px rgba(123, 30, 58, 0.06)",
    transition: "all 0.2s ease",
  },

  iconBox: {
    width: "46px",
    height: "46px",
    borderRadius: "12px",
    background: "#F6E9ED",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 10px",
  },

  optionTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#2E2E2E",
  },
};