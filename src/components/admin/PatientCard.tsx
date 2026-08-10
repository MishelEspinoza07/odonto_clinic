import type { Patient } from "../../interfaces/patient.interfaces";

interface Props {
  patient: Patient;

  onEdit: () => void;

  onDelete: () => void;
}

const calculateAge = (birthDate?: string) => {
  if (!birthDate) return null;

  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birth.getDate())
  ) {
    age--;
  }

  return age;
};
const PatientCard = ({
  patient,
  onEdit,
  onDelete,
}: Props) => {
  const age = calculateAge(patient.birthDate);
  return (
    <div style={styles.card}>
      <h3 style={styles.name}>
        👤 {patient.user?.name || "Sin nombre"}
      </h3>

      <p>📧 {patient.user?.email || "Sin correo"}</p>

      <p>📞 {patient.phone || "Sin teléfono"}</p>

      <p>🎂 {age!== null ? `${age} años` : "Sin fecha de nacimiento"} años</p>

      <p>📍 {patient.address || "Sin dirección registrada"}</p>

      <div style={styles.actions}>
        <button
          style={styles.editBtn}
          onClick={onEdit}
        >
          ✏️ Editar
        </button>

        <button
          style={styles.deleteBtn}
          onClick={onDelete}
        >
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "white",
    borderRadius: "12px",
    padding: "15px",
    border: "1px solid var(--secondary)",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  name: {
    margin: 0,
    color: "var(--primary)",
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  editBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },

  deleteBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#dc2626",
    color: "white",
    cursor: "pointer",
  },
};

export default PatientCard;