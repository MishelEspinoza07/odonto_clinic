import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getMyProfile, updateMyProfile } from "../../services/user.service";

/* ================= TYPES ================= */

type UserProfile = {
  id: number;
  name: string;
  email: string;
  patient?: {
    phone?: string;
    birthDate?: string;
    gender?: string;
    address?: string;
  };
  dentist?: {
    specialty?: string;
    yearsExperience?: number;
    description?: string;
    licenseNumber?: string;
    phone?: string;
    location?: string;
  };
};

const EditProfilePage = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  /* ================= LOAD PROFILE ================= */

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getMyProfile();
        setUser(data);
      } catch (err) {
        setError("Error cargando perfil");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  /* ================= HANDLERS ================= */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;

    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handlePatientChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!user) return;

    setUser({
      ...user,
      patient: {
        ...user.patient,
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleDentistChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!user) return;

    setUser({
      ...user,
      dentist: {
        ...user.dentist,
        [e.target.name]: e.target.value,
      },
    });
  };

  /* ================= SAVE ================= */

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    setError("");
    setSuccess(false);

    try {
      const payload = {
        name: user.name,
        email: user.email,
        patient: user.patient
          ? {
              phone: user.patient.phone,
              birthDate: user.patient.birthDate,
              gender: user.patient.gender,
              address: user.patient.address,
            }
          : undefined,
        dentist: user.dentist
          ? {
              specialty: user.dentist.specialty,
              yearsExperience: user.dentist.yearsExperience,
              description: user.dentist.description,
              licenseNumber: user.dentist.licenseNumber,
              phone: user.dentist.phone,
              location: user.dentist.location,
            }
          : undefined,
      };

      await updateMyProfile(payload);

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("No se pudo guardar la información. Intenta nuevamente.");
    } finally {
      setSaving(false);
    }
  };

  /* ================= UI STATES ================= */

  if (loading) {
    return <p style={styles.empty}>Cargando...</p>;
  }

  if (!user) {
    return <p style={styles.empty}>Error cargando perfil.</p>;
  }

  const location = useLocation(); // importa useLocation
  const backPath = location.pathname.startsWith("/dentist") 
  ? "/dentist/profile" 
  : "/patient/profile";

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Editar perfil</h1>
          <p style={styles.subtitle}>
            Actualiza tu información personal
          </p>
        </div>

        <button
          style={styles.backBtn}
          onClick={() => navigate(backPath)}
        >
          Volver
        </button>
      </div>

      {/* MESSAGES */}
      {success && (
        <div style={styles.successBox}>
          Perfil actualizado correctamente
        </div>
      )}

      {error && (
        <div style={styles.errorBox}>{error}</div>
      )}

      {/* GENERAL INFO */}
      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>
          Información general
        </h2>

        <div style={styles.grid}>
          <div style={styles.field}>
            <label style={styles.label}>Nombre</label>
            <input
              name="name"
              value={user.name || ""}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Correo</label>
            <input
              name="email"
              value={user.email || ""}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
        </div>
      </div>

      {/* PATIENT */}
      {user.patient && (
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            Datos del paciente
          </h2>

          <div style={styles.grid}>
            <div style={styles.field}>
              <label style={styles.label}>Teléfono</label>
              <input
                name="phone"
                value={user.patient?.phone || ""}
                onChange={handlePatientChange}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Fecha deNacimiento
              </label>
              <input
                type="date"
                name="birthDate"
                value={user.patient?.birthDate || ""}
                onChange={handlePatientChange}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Género</label>
              <select
                name="gender"
                value={user.patient?.gender || ""}
                onChange={(e) =>
                  setUser({
                    ...user,
                    patient: {
                      ...user.patient,
                      gender: e.target.value,
                    },
                  })
                }
                style={styles.input}
              >
                <option value="">Seleccionar</option>
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Dirección</label>
              <input
                name="address"
                value={user.patient?.address || ""}
                onChange={handlePatientChange}
                style={styles.input}
              />
            </div>

          </div>
        </div>
      )}

      {/* DENTIST */}
      {user.dentist && (
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            Datos profesionales
          </h2>

          <div style={styles.grid}>
            <div style={styles.field}>
              <label style={styles.label}>
                Especialidad
              </label>
              <input
                name="specialty"
                value={user.dentist?.specialty || ""}
                onChange={handleDentistChange}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Experiencia (años)
              </label>
              <input
                name="yearsExperience"
                type="number"
                value={user.dentist?.yearsExperience || ""}
                onChange={handleDentistChange}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Número de licencia
              </label>
              <input
                name="licenseNumber"
                value={user.dentist?.licenseNumber || ""}
                onChange={handleDentistChange}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Teléfono</label>
              <input
                name="phone"
                value={user.dentist?.phone || ""}
                onChange={handleDentistChange}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Ubicación</label>
              <input
                name="location"
                value={user.dentist?.location || ""}
                onChange={handleDentistChange}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Descripción</label>
              <input
                name="description"
                value={user.dentist?.description || ""}
                onChange={handleDentistChange}
                style={styles.input}
              />
            </div>

          </div>
        </div>
      )}

      {/* ACTIONS */}
      <div style={styles.actions}>
        <button
          style={{
            ...styles.saveBtn,
            opacity: saving ? 0.7 : 1,
          }}
          disabled={saving}
          onClick={handleSave}
        >
          {saving ? "Guardando..." : "Guardar cambios"}
        </button>

        <button
          style={styles.cancelBtn}
          onClick={() => navigate(backPath)}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default EditProfilePage;

/* ================= STYLES ================= */

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    padding: "20px",
    background: "#F7F7F7",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 700,
    color: "#7B1E3A",
  },

  subtitle: {
    margin: "4px 0 0",
    color: "#6B6B6B",
    fontSize: "14px",
  },

  backBtn: {
    background: "white",
    border: "1px solid #7B1E3A",
    color: "#7B1E3A",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  card: {
    background: "white",
    border: "1px solid #E5E5E5",
    borderRadius: "12px",
    padding: "20px",
  },

  sectionTitle: {
    margin: "0 0 15px",
    fontSize: "15px",
    color: "#7B1E3A",
    fontWeight: 600,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "13px",
    color: "#666",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #DDD",
    outline: "none",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

  saveBtn: {
    background: "#7B1E3A",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  cancelBtn: {
    background: "white",
    border: "1px solid #CCC",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  successBox: {
    background: "#E8F5ED",
    color: "#2E7D32",
    padding: "10px",
    borderRadius: "8px",
  },

  errorBox: {
    background: "#FDEAEA",
    color: "#C62828",
    padding: "10px",
    borderRadius: "8px",
  },

  empty: {
    color: "#666",
  },
};