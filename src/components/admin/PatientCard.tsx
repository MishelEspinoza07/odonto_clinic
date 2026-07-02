import type { Patient } from "../../interfaces/patient.interfaces";

interface Props {
  patient: Patient;

  onEdit: () => void;

  onDelete: () => void;
}

const PatientCard = ({
  patient,
  onEdit,
  onDelete,
}: Props) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.name}>
        👤 {patient.name}
      </h3>

      <p>📧 {patient.email}</p>

      <p>📞 {patient.phone}</p>

      <p>🎂 {patient.age} años</p>

      <p>📍 {patient.address}</p>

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