import { useState } from "react";
import * as authService from "../../services/auth.service";
import { useNavigate } from "react-router-dom";

const RegisterPatientPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    birthDate: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Completa los campos obligatorios");
      return;
    }
    try {
    await authService.registerPatient?.(
      form.name,
      form.email,
      form.password, 
      form.phone || undefined,
      form.birthDate || undefined
    );

    alert("Paciente registrado correctamente");

    navigate("/login");
    } catch (error: any) {
      alert(
        error?.response?.data?.message ||
          "No se pudo completar el registro"
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Registro de Paciente</h2>

        <p style={styles.subtitle}>
          Complete los siguientes datos para crear una cuenta.
        </p>

        <div style={styles.form}>
          <input
            style={styles.input}
            placeholder="Nombre completo"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Correo electrónico"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            style={styles.input}
            placeholder="Teléfono"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            style={styles.input}
            type="date"
            placeholder="Fecha de nacimiento"
            value={form.birthDate}
            onChange={(e) =>
              setForm({ ...form, birthDate: e.target.value })
            }
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            style={styles.button}
            onClick={handleRegister}
          >
            Registrarse
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => navigate("/login")}
          >
            Ya tengo cuenta
          </button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #fdf7f9 0%, #f8eef2 50%, #f3e4ea 100%)",
    padding: "30px",
  },

  card: {
    width: "100%",
    maxWidth: "460px",
    background: "#FFFFFF",
    borderRadius: "22px",
    padding: "40px",
    border: "1px solid rgba(123,30,58,.15)",
    boxShadow: "0 20px 45px rgba(123,30,58,.18)",
  },

  title: {
    color: "#7B1E3A",
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "10px",
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    fontSize: "15px",
    marginBottom: "30px",
    lineHeight: 1.5,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  input: {
    padding: "14px",
    borderRadius: "12px",
    border: "1.5px solid #D8C2CB",
    background: "#FFFFFF",
    outline: "none",
    fontSize: "15px",
    transition: "0.25s",
  },

  button: {
    marginTop: "8px",
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    boxShadow: "0 8px 20px rgba(123,30,58,.30)",
    transition: "0.25s",
  },

  secondaryBtn: {
    background: "#FFFFFF",
    color: "#7B1E3A",
    border: "2px solid #7B1E3A",
    padding: "14px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    transition: "0.25s",
  },
};

export default RegisterPatientPage;