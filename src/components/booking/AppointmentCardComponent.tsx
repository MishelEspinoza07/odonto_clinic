
import { useNavigate } from "react-router-dom";
import type { Appointment } from "../../interfaces/appointment.interfaces";

interface Props {
  appointment: Appointment;
}

const AppointmentCardComponent = ({ appointment }: Props) => {
  const navigate = useNavigate();

  const getStatusStyles = () => {
    switch (appointment.status) {
      case "PENDING":
        return {
          background: "#FFF4E5",
          color: "#B45309",
          border: "#F6D8A8",
          label: "Pendiente",
        };

      case "CONFIRMED":
        return {
          background: "#F6E9ED",
          color: "#7B1E3A",
          border: "#E7C3D0",
          label: "Confirmada",
        };

      case "COMPLETED":
        return {
          background: "#EAF7EE",
          color: "#15803D",
          border: "#CDEBD6",
          label: "Completada",
        };

      case "CANCELLED":
        return {
          background: "#FBEAEA",
          color: "#B91C1C",
          border: "#F3C7C7",
          label: "Cancelada",
        };

      default:
        return {
          background: "#F3F4F6",
          color: "#4B5563",
          border: "#E5E7EB",
          label: appointment.status,
        };
    }
  };

  const statusStyles = getStatusStyles();

  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "1px solid #F2DDE5",
        borderRadius: "18px",
        padding: "20px",
        marginBottom: "16px",
        boxShadow: "0 8px 20px rgba(123, 30, 58, 0.06)",
      }}
    >
      {/* ENCABEZADO */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12px",
          marginBottom: "18px",
        }}
      >
        <div>
          <h3
            style={{
              margin: 0,
              color: "#5A1028",
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            Dr. {appointment.dentist?.user.name || "Odontólogo"}
          </h3>

          <p
            style={{
              margin: "4px 0 0",
              color: "#999",
              fontSize: "12.5px",
            }}
          >
            Consulta odontológica
          </p>
        </div>

        <span
          style={{
            color: statusStyles.color,
            background: statusStyles.background,
            border: `1px solid ${statusStyles.border}`,
            padding: "5px 10px",
            borderRadius: "999px",
            fontSize: "11px",
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          {statusStyles.label}
        </span>
      </div>

      {/* INFORMACIÓN */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            background: "#FFF7FA",
            border: "1px solid #F2DDE5",
            borderRadius: "12px",
            padding: "11px 12px",
          }}
        >
          <span
            style={{
              display: "block",
              color: "#B98498",
              fontSize: "11px",
              fontWeight: 600,
              marginBottom: "4px",
            }}
          >
            FECHA
          </span>

          <span
            style={{
              color: "#5A1028",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            {appointment.date}
          </span>
        </div>

        <div
          style={{
            background: "#FFF7FA",
            border: "1px solid #F2DDE5",
            borderRadius: "12px",
            padding: "11px 12px",
          }}
        >
          <span
            style={{
              display: "block",
              color: "#B98498",
              fontSize: "11px",
              fontWeight: 600,
              marginBottom: "4px",
            }}
          >
            HORA
          </span>

          <span
            style={{
              color: "#5A1028",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            {appointment.time}
          </span>
        </div>
      </div>

      {/* MOTIVO */}
      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #F2DDE5",
          borderRadius: "12px",
          padding: "11px 12px",
          marginBottom: "18px",
        }}
      >
        <span
          style={{
            display: "block",
            color: "#B98498",
            fontSize: "11px",
            fontWeight: 600,
            marginBottom: "4px",
          }}
        >
          MOTIVO DE LA CONSULTA
        </span>

        <span
          style={{
            color: "#4B5563",
            fontSize: "13px",
          }}
        >
          {appointment.reason || "Consulta general"}
        </span>
      </div>

      {/* BOTONES */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          paddingTop: "4px",
        }}
      >
        {appointment.status !== "CANCELLED" && (
          <button
            onClick={() =>
              navigate(`/patient/payment/${appointment.id}`)
            }
            style={{
              flex: 1,
              background: "#7B1E3A",
              color: "#FFFFFF",
              border: "none",
              padding: "11px 14px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "13px",
              boxShadow: "0 6px 14px rgba(123, 30, 58, 0.18)",
            }}
          >
            Pagar
          </button>
        )}

        <button
          onClick={() =>
            navigate(`/patient/appointment/${appointment.id}`)
          }
          style={{
            flex: 1,
            background: "#FFFFFF",
            color: "#7B1E3A",
            border: "1px solid #D9AEBB",
            padding: "11px 14px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: "13px",
          }}
        >
          Ver detalle
        </button>
      </div>
    </div>
  );
};

export default AppointmentCardComponent;
