interface Props {
  quantity: number;
  minimumStock: number;
}

const StockBadge = ({
  quantity,
  minimumStock,
}: Props) => {
  const low = quantity <= minimumStock;

  return (
    <span
      style={{
        background: low ? "#ffdddd" : "#d4edda",
        color: low ? "#b00020" : "#155724",
        padding: "4px 10px",
        borderRadius: "6px",
        fontWeight: "bold",
        fontSize: "13px",
      }}
    >
      {low ? "Stock Bajo" : "Disponible"}
    </span>
  );
};

export default StockBadge;