import { useNavigate } from "react-router-dom";

const DentistDashboardPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // localStorage.removeItem("token");
    navigate("/");
  };

  const options = [
    {
      title: "Citas",
      description: "Gestiona todas tus citas programadas.",
      path: "/dentist/appointments",
    },
    {
      title: "Calendario",
      description: "Consulta tu agenda y disponibilidad.",
      path: "/dentist/calendar",
    },
    {
      title: "Perfil",
      description: "Visualiza tu información personal.",
      path: "/dentist/profile",
    },
    {
      title: "Editar Perfil",
      description: "Actualiza tus datos personales.",
      path: "/dentist/profile/edit",
    },
    {
      title: "Materiales",
      description: "Administra el inventario odontológico.",
      path: "/dentist/materials",
    },
    {
      title: "Horario",
      description: "Configura tus horarios de atención.",
      path: "/dentist/schedule",
    },
    {
      title: "Historial Médico",
      description: "Consulta los registros clínicos.",
      path: "/dentist/medical-records",
    },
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
        >
          Cerrar sesión
        </button>
      </div>

      <div style={styles.grid}>
        {options.map((option) => (
          <div
            key={option.path}
            style={styles.card}
            onClick={() => navigate(option.path)}
          >
            <h3 style={styles.cardTitle}>
              {option.title}
            </h3>

            <p style={styles.cardDescription}>
              {option.description}
            </p>

            <button style={styles.cardButton}>
              Acceder
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "#FFF7FA",
    padding: "35px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "35px",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "34px",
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
    padding: "14px 24px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: 600,
    transition: "0.25s",
    boxShadow: "0 8px 18px rgba(123,30,58,.20)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
    gap: "24px",
  },

  card: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "18px",
    padding: "25px",
    cursor: "pointer",
    transition: "0.25s",
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "180px",
  },

  cardTitle: {
    margin: 0,
    marginBottom: "12px",
    color: "#7B1E3A",
    fontSize: "22px",
    fontWeight: 700,
  },

  cardDescription: {
    color: "#666",
    fontSize: "15px",
    lineHeight: 1.6,
    flex: 1,
    marginBottom: "20px",
  },

  cardButton: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default DentistDashboardPage;