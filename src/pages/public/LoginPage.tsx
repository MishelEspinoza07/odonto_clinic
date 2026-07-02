import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/auth.service";
import { useAuth } from "../../hooks/useAuth";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUser } = useAuth();

  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);

    try {
      const response = await login(email, password);

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("currentUser", JSON.stringify(user));

      setUser(user);

      switch (user.role) {
        case "ADMIN":
          navigate("/admin/dashboard");
          break;

        case "DENTIST":
          navigate("/dentist/dashboard");
          break;

        case "PATIENT":
          navigate("/patient/dashboard");
          break;

        default:
          navigate("/");
      }
    } catch (error: any) {
      alert(error.response?.data?.message || "Error de login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Iniciar Sesión</h2>

        <p style={styles.subtitle}>
          Accede al sistema de gestión odontológica
        </p>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            ...styles.button,
            opacity: loading ? 0.75 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Ingresando..." : "Ingresar"}
        </button>

        <div style={styles.testBox}>
          <p style={styles.testTitle}>Usuario Administrador</p>

          <p>
            <strong>Correo:</strong> admin@clinic.com
          </p>

          <p>
            <strong>Contraseña:</strong> admin123
          </p>
        </div>

        <button
          onClick={() => navigate("/forgot-password")}
          style={styles.forgotBtn}
        >
          ¿Olvidaste tu contraseña?
        </button>

        <button
          onClick={() => navigate("/")}
          style={styles.linkBtn}
        >
          Volver al inicio
        </button>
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
    width: "100%",
    maxWidth: "430px",
    background: "#FFFFFF",
    borderRadius: "22px",
    padding: "40px",
    textAlign: "center",
    border: "1px solid rgba(123,30,58,0.15)",
    boxShadow: "0 20px 45px rgba(123,30,58,0.18)",
  },

  title: {
    color: "#7B1E3A",
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "10px",
  },

  subtitle: {
    color: "#666",
    fontSize: "15px",
    marginBottom: "30px",
    lineHeight: 1.5,
  },

  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1.5px solid #D8C2CB",
    background: "#FFFFFF",
    marginBottom: "18px",
    outline: "none",
    fontSize: "15px",
    boxSizing: "border-box",
    transition: "0.25s",
  },

  button: {
    width: "100%",
    padding: "14px",
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "12px",
    fontWeight: 600,
    fontSize: "15px",
    marginTop: "5px",
    marginBottom: "25px",
    boxShadow: "0 8px 20px rgba(123,30,58,.30)",
    transition: "0.25s",
  },

  testBox: {
    background: "#FAF5F7",
    border: "1px solid #E6D6DC",
    borderRadius: "14px",
    padding: "18px",
    marginBottom: "20px",
    textAlign: "left",
    color: "#444",
    fontSize: "14px",
  },

  testTitle: {
    color: "#7B1E3A",
    fontWeight: 700,
    marginBottom: "12px",
    textAlign: "center",
  },

  forgotBtn: {
    background: "transparent",
    border: "none",
    color: "#7B1E3A",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "10px",
  },

  linkBtn: {
    background: "transparent",
    border: "none",
    color: "#7B1E3A",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 600,
  },
};

export default LoginPage;