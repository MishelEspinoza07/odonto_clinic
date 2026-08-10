import { useState } from "react";
import { registerDentist } from "../../services/auth.service";
import { useNavigate } from "react-router-dom";

const specialtiesList = [
  "Ortodoncia",
  "Endodoncia",
  "Odontología General",
  "Cirugía Oral",
  "Periodoncia",
  "Implantología",
];

const RegisterDentistPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    licenseNumber: "",
    experience: "",
    location: "",
    description: "",
    specialty: "",
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.licenseNumber ||
      !form.specialty
    ) {
      alert(
        "Completa los campos obligatorios (incluida especialidad y número de licencia)"
      );
      return;
    }

    try {
      await registerDentist(form.name, form.email, form.password);

      alert(
        "Odontólogo registrado correctamente. Tu cuenta quedará pendiente de aprobación por el administrador."
      );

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
        <h2 style={styles.title}>Registro de Odontólogo</h2>

        <p style={styles.subtitle}>
          Complete la información para crear su cuenta profesional.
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
            type="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <input
            style={styles.input}
            placeholder="Número de licencia profesional"
            value={form.licenseNumber}
            onChange={(e) =>
              setForm({
                ...form,
                licenseNumber: e.target.value,
              })
            }
          />

          <input
            style={styles.input}
            type="number"
            placeholder="Años de experiencia"
            value={form.experience}
            onChange={(e) =>
              setForm({
                ...form,
                experience: e.target.value,
              })
            }
          />

          <input
            style={styles.input}
            placeholder="Ubicación (Ciudad)"
            value={form.location}
            onChange={(e) =>
              setForm({
                ...form,
                location: e.target.value,
              })
            }
          />

          <textarea
            style={styles.textarea}
            placeholder="Descripción profesional"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />

          <div>
            <p style={styles.specialtyTitle}>
              Especialidades
            </p>

            <div style={styles.specialties}>
              {specialtiesList.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setForm({ ...form, specialty: sp })}
                  style={{
                    ...styles.specialtyBtn,
                    background: form.specialty === sp
                      ? "#7B1E3A"
                      : "#FFFFFF",
                    color: form.specialty === sp
                      ? "#FFFFFF"
                      : "#7B1E3A",
                  }}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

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
    maxWidth: "600px",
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

  textarea: {
    padding: "14px",
    borderRadius: "12px",
    border: "1.5px solid #D8C2CB",
    background: "#FFFFFF",
    outline: "none",
    minHeight: "110px",
    resize: "vertical",
    fontSize: "15px",
    transition: "0.25s",
  },

  specialtyTitle: {
    color: "#7B1E3A",
    fontWeight: 600,
    marginBottom: "12px",
    fontSize: "15px",
  },

  specialties: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },

  specialtyBtn: {
    border: "2px solid #7B1E3A",
    padding: "8px 16px",
    borderRadius: "25px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: 500,
    transition: "0.25s",
  },

  button: {
    marginTop: "10px",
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

export default RegisterDentistPage;