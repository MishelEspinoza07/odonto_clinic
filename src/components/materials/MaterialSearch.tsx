interface Props {
  value: string;
  onChange: (value: string) => void;
}

const MaterialSearch = ({
  value,
  onChange,
}: Props) => {
  return (
    <input
      type="text"
      placeholder="Buscar material..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={styles.input}
    />
  );
};

const styles: Record<string, React.CSSProperties> = {
  input: {
    width: "280px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
};

export default MaterialSearch;