import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Clínica Odontológica</h1>

        <p style={styles.subtitle}>
          Sistema de gestión de citas, historial clínico y pacientes
        </p>

        <div style={styles.buttons}>
          <button
            style={styles.primaryBtn}
            onClick={() => navigate("/login")}
          >
            Iniciar Sesión
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => navigate("/register/patient")}
          >
            Registrarse como Paciente
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => navigate("/register/dentist")}
          >
            Registrarse como Odontólogo
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => navigate("/about")}
          >
            Acerca de Nosotros
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => navigate("/forgot-password")}
          >
            Recuperar Contraseña
          </button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #fdf7f9 0%, #f8eef2 50%, #f3e4ea 100%)",
    padding: "20px",
  },

  card: {
    background: "#ffffff",
    borderRadius: "22px",
    padding: "45px",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center",
    boxShadow: "0 20px 45px rgba(123,30,58,0.18)",
    border: "1px solid rgba(123,30,58,0.15)",
  },

  title: {
    color: "#7B1E3A",
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "12px",
    letterSpacing: "0.5px",
  },

  subtitle: {
    color: "#666",
    fontSize: "15px",
    lineHeight: 1.6,
    marginBottom: "30px",
  },

  buttons: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  primaryBtn: {
    background: "#7B1E3A",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    transition: "all .25s ease",
    boxShadow: "0 6px 18px rgba(123,30,58,0.35)",
  },

  secondaryBtn: {
    background: "#ffffff",
    color: "#7B1E3A",
    border: "2px solid #7B1E3A",
    padding: "14px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    transition: "all .25s ease",
  },
};

export default HomePage;