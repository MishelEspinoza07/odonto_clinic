import type { Dentist } from "../../interfaces/dentist.interfaces";

interface Props {
  dentist: Dentist;
  onClick: () => void;
}

const DentistCardComponent = ({ dentist, onClick }: Props) => {
  const initials = (dentist.user?.name || "")
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div 
      onClick={onClick}
      style={styles.card}
    >
      <div style={styles.header}>
        <div style={styles.avatar}>
          {initials || "?"}
        </div>
        <div>
          <h3 style={styles.name}>{dentist.name}</h3>
          <p style={styles.specialty}>{dentist.specialty || "Sin especialidad"}</p>
        </div>
      </div>

      <div style={styles.info}>
        <p style={styles.location}>
          📍 {dentist.location || "Ubicación no registrada"}
        </p>
        <div style={styles.rating}>
          🎓 {dentist.yearsExperience ?? 0} años de experiencia
        </div>
      </div>

      <button style={styles.button} onClick={onClick}>
        Ver perfil completo
      </button>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#ffffff",
    border: "1px solid #e5d7df",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "16px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 12px rgba(123, 30, 58, 0.08)",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "16px",
  },

  avatar: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    background: "#7B1E3A",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: 700,
  },

  name: {
    margin: "0 0 4px 0",
    fontSize: "18px",
    fontWeight: 700,
    color: "#1f2937",
  },

  specialty: {
    margin: 0,
    color: "#7B1E3A",
    fontWeight: 600,
    fontSize: "15px",
  },

  info: {
    marginBottom: "18px",
    paddingBottom: "14px",
    borderBottom: "1px solid #f3e8f0",
  },

  location: {
    margin: "6px 0",
    color: "#6b7280",
    fontSize: "14.5px",
  },

  rating: {
    color: "#d97706",
    fontWeight: 600,
    fontSize: "15px",
  },

  ratingText: {
    color: "#6b7280",
    fontSize: "14px",
    fontWeight: 400,
  },

  button: {
    width: "100%",
    background: "#7B1E3A",
    color: "#ffffff",
    border: "none",
    padding: "11px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14.5px",
  },
};

export default DentistCardComponent;