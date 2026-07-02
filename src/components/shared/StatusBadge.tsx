// src/components/shared/StatusBadge.tsx
interface StatusBadgeProps {
  status: string;
}

const statusMap: Record<string, { bg: string; fg: string; label: string }> = {
  PENDING: { bg: "var(--accent-light)", fg: "#1e319a", label: "Pendiente" },
  CONFIRMED: { bg: "var(--primary-light)", fg: "var(--primary-dark)", label: "Confirmada" },
  COMPLETED: { bg: "#E3F3EA", fg: "var(--success)", label: "Completada" },
  CANCELLED: { bg: "var(--danger-light)", fg: "var(--danger)", label: "Cancelada" },
  PAID: { bg: "#E3F3EA", fg: "var(--success)", label: "Pagado" },
  FAILED: { bg: "var(--danger-light)", fg: "var(--danger)", label: "Fallido" },
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = statusMap[status] || {
    bg: "var(--border)",
    fg: "var(--text-muted)",
    label: status,
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 600,
        background: config.bg,
        color: config.fg,
      }}
    >
      {config.label}
    </span>
  );
};

export default StatusBadge;