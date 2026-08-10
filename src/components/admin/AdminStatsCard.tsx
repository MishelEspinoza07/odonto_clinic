interface Props {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}

const AdminStatsCard = ({
  title,
  value,
  icon,
}: Props) => {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>

      <div>
        <h3 style={styles.value}>{value}</h3>
        <p style={styles.title}>{title}</p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "var(--white)",
    border: "1px solid var(--secondary)",
    borderRadius: "14px",
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },

  icon: {
    fontSize: "30px",
  },

  value: {
    margin: 0,
    color: "var(--primary)",
  },

  title: {
    margin: 0,
    fontSize: "14px",
    opacity: 0.7,
  },
};

export default AdminStatsCard;