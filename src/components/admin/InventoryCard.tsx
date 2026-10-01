import type { Material } from "../../interfaces/material.interfaces";

interface Props {
  item: Material;
  onDelete: () => void;
  onUpdateStock: () => void;
}

const BoxIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M4 7.5L12 12M12 12L20 7.5M12 12V21"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

const InventoryCard = ({ item, onDelete, onUpdateStock }: Props) => {
  const getStatus = () => {
    if (item.quantity === 0) {
      return { text: "SIN STOCK", color: "#DC2626" };
    }

    if (item.quantity < item.minimumStock) {
      return { text: "BAJO STOCK", color: "#D97706" };
    }

    return null;
  };

  const status = getStatus();

  return (
    <div style={styles.card}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.icon}>
          <BoxIcon />
        </div>

        <div style={styles.headerText}>
          <h3 style={styles.title}>{item.name}</h3>
          <span style={styles.category}>{item.category}</span>
        </div>

        {status && (
          <span style={{ ...styles.status, background: status.color }}>
            {status.text}
          </span>
        )}
      </div>

      {/* INFO */}
      <div style={styles.info}>
        <div style={styles.row}>
          <span style={styles.rowLabel}>Cantidad actual</span>
          <strong style={styles.rowValue}>{item.quantity}</strong>
        </div>

        <div style={styles.row}>
          <span style={styles.rowLabel}>Stock mínimo</span>
          <strong style={styles.rowValue}>{item.minimumStock}</strong>
        </div>
      </div>

      {/* ACCIONES */}
      <div style={styles.actions}>
        <button type="button" style={styles.stockButton} onClick={onUpdateStock}>
          Actualizar stock
        </button>

        <button type="button" style={styles.deleteButton} onClick={onDelete}>
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default InventoryCard;

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#FFFFFF",
    borderRadius: "18px",
    padding: "20px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 8px 22px rgba(123,30,58,.08)",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  header: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
    flexWrap: "wrap",
  },

  icon: {
    width: "46px",
    height: "46px",
    minWidth: "46px",
    borderRadius: "12px",
    background: "#7B1E3A",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  headerText: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    flex: 1,
    minWidth: 0,
  },

  title: {
    margin: 0,
    color: "#333",
    fontSize: "16.5px",
    fontWeight: 700,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  category: {
    color: "#7B1E3A",
    fontSize: "12.5px",
    fontWeight: 600,
  },

  status: {
    color: "#FFFFFF",
    padding: "6px 12px",
    borderRadius: "30px",
    fontWeight: 700,
    fontSize: "11px",
    whiteSpace: "nowrap",
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px dashed #EEE",
    paddingBottom: "8px",
  },

  rowLabel: {
    color: "#888",
    fontSize: "13px",
  },

  rowValue: {
    color: "#333",
    fontSize: "14px",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

  stockButton: {
    flex: 1,
    border: "none",
    background: "#7B1E3A",
    color: "#FFFFFF",
    padding: "11px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13.5px",
  },

  deleteButton: {
    flex: 1,
    background: "#FFFFFF",
    color: "#B91C1C",
    border: "1px solid #F3C7C7",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13.5px",
  },
};
