import { useNavigate } from "react-router-dom";
import type { Appointment } from "../../interfaces/appointment.interfaces";

interface Props {
  appointment: Appointment;
}

const AppointmentCardComponent = ({
  appointment,
}: Props) => {
  const navigate = useNavigate();

  const getStatusColor = () => {
    switch (appointment.status) {
      case "PENDING":
        return "#f59e0b";

      case "CONFIRMED":
        return "#2563eb";

      case "COMPLETED":
        return "#16a34a";

      case "CANCELLED":
        return "#dc2626";

      default:
        return "#6b7280";
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "16px",
        boxShadow: "0 2px 6px rgba(0,0,0,.08)",
      }}
    >
      <h3 style={{ marginTop: 0 }}>
        🦷 {appointment.dentist?.user.name}
      </h3>

      <p>
        <strong>Fecha:</strong> {appointment.date}
      </p>

      <p>
        <strong>Hora:</strong> {appointment.time}
      </p>

      <p>
        <strong>Motivo:</strong>{" "}
        {appointment.reason || "Consulta"}
      </p>

      <p>
        <strong>Estado:</strong>{" "}
        <span
          style={{
            color: "white",
            background: getStatusColor(),
            padding: "4px 10px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {appointment.status}
        </span>
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        {appointment.status !== "CANCELLED" && (
          <button
            onClick={() =>
              navigate(
                `/patient/payment/${appointment.id}`
              )
            }
            style={{
              background: "#16a34a",
              color: "white",
              border: "none",
              padding: "10px 14px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            💳 Pagar
          </button>
        )}

        <button
          onClick={() =>
            navigate(
              `/patient/appointment/${appointment.id}`
            )
          }
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 14px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Ver detalle
        </button>
      </div>
    </div>
  );
};

export default AppointmentCardComponent;