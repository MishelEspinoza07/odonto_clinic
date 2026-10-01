import { useNavigate } from "react-router-dom";
import {
  IconCalendar,
  IconProfile,
  IconEdit,
  IconPackage,
  IconClock,
  IconDocument,
  IconLogout,
  IconPrescription,
} from "../../components/icons/Icons";

const DentistDashboardPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const options = [
    { title: "Citas", path: "/dentist/appointments", icon: IconCalendar },
    { title: "Calendario", path: "/dentist/calendar", icon: IconCalendar },
    { title: "Perfil", path: "/dentist/profile", icon: IconProfile },
   //  { title: "Editar Perfil", path: "/dentist/profile/edit", icon: IconEdit },
    { title: "Materiales", path: "/dentist/materials", icon: IconPackage },
    { title: "Horario", path: "/dentist/schedule", icon: IconClock },
    { title: "Historial Médico", path: "/dentist/medical-records", icon: IconDocument },
    { title: "Recetas", path: "/dentist/prescriptions", icon: IconPrescription },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Panel del Dentista</h1>
          <p style={styles.subtitle}>
            Selecciona una opción para administrar tu información.
          </p>
        </div>

        <button
          style={styles.logoutBtn}
          onClick={handleLogout}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#5A1028";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "#7B1E3A";
          }}
        >
          <IconLogout size={16} color="#FFFFFF" />
          <span>Cerrar sesión</span>
        </button>
      </div>

      <div style={styles.grid}>
        {options.map((option) => {
          const Icon = option.icon;

          return (
            <div
              key={option.path}
              style={styles.card}
              onClick={() => navigate(option.path)}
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

              <div style={styles.cardTitle}>{option.title}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "35px",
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
    color: "#7B1E3A",
    fontSize: "30px",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "8px",
    color: "#666",
    fontSize: "15px",
  },

  logoutBtn: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "12px",
    padding: "12px 22px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
    fontWeight: 600,
    transition: "0.25s",
    boxShadow: "0 8px 18px rgba(123,30,58,.20)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
    gap: "16px",
  },

  card: {
    background: "#FFFFFF",
    border: "1px solid #E6D6DA",
    borderRadius: "16px",
    padding: "22px",
    cursor: "pointer",
    textAlign: "center",
    boxShadow: "0 3px 10px rgba(123,30,58,.06)",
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

  cardTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#2E2E2E",
  },
};

export default DentistDashboardPage;