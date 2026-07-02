import type { Material } from "../../interfaces/material.interfaces";

interface Props {
  item: Material;
  onDelete: () => void;
}

const InventoryCard = ({ item, onDelete }: Props) => {

  const getStatusColor = () => {
    if (item.quantity === 0) return "#B91C1C";
    if (item.quantity <= item.minimumStock) return "#D97706";
    return "#15803D";
  };

  const getStatusText = () => {
    if (item.quantity === 0) return "SIN STOCK";
    if (item.quantity <= item.minimumStock) return "BAJO STOCK";
    return "DISPONIBLE";
  };

  return (
    <div style={styles.card}>

      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.icon}>
          📦
        </div>

        <div style={styles.titleBlock}>
          <h3 style={styles.title}>
            {item.name}
          </h3>

          <span style={styles.category}>
            {item.category}
          </span>
        </div>
      </div>

      {/* INFO */}
      <div style={styles.info}>
        <div style={styles.row}>
          <span>Cantidad</span>
          <strong>{item.quantity}</strong>
        </div>

        <div style={styles.row}>
          <span>Unidad</span>
          <strong>{item.unit}</strong>
        </div>

        <div style={styles.row}>
          <span>Mínimo</span>
          <strong>{item.minimumStock}</strong>
        </div>
      </div>

      {/* STATUS */}
      <div
        style={{
          ...styles.status,
          background: getStatusColor(),
        }}
      >
        {getStatusText()}
      </div>

      {/* ACTION */}
      <button
        style={styles.deleteBtn}
        onClick={onDelete}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#5A1028";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#7B1E3A";
        }}
      >
        Eliminar
      </button>

    </div>
  );
};

export default InventoryCard;
const styles: Record<string, React.CSSProperties> = {

  card: {
    background: "#FFFFFF",
    borderRadius: "18px",
    padding: "18px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 10px 25px rgba(123,30,58,.08)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    transition: "all .25s ease",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  icon: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    background: "#7B1E3A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    color: "#fff",
  },

  titleBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },

  title: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 700,
    color: "#333",
  },

  category: {
    fontSize: "12px",
    color: "#7B1E3A",
    fontWeight: 500,
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "6px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    color: "#555",
    padding: "4px 0",
    borderBottom: "1px dashed #EEE",
  },

  status: {
    alignSelf: "flex-start",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "30px",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.5px",
    marginTop: "6px",
  },

  deleteBtn: {
    marginTop: "10px",
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#7B1E3A",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
    transition: "0.2s",
  },
};