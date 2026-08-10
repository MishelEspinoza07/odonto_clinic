interface Props {
  title: string;
  icon: React.ReactNode
  onClick: () => void;
}

const QuickAccessCard = ({
  title,
  icon,
  onClick,
}: Props) => {
  return (
    <div style={styles.card} onClick={onClick}>
      <div style={styles.icon}>{icon}</div>

      <h3 style={styles.title}>{title}</h3>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "var(--white)",
    border: "1px solid var(--secondary)",
    borderRadius: "12px",
    padding: "20px",
    cursor: "pointer",
    textAlign: "center",
    transition: "0.2s",
  },

  icon: {
    fontSize: "28px",
    marginBottom: "10px",
  },

  title: {
    margin: 0,
    color: "var(--text)",
  },
};

export default QuickAccessCard;