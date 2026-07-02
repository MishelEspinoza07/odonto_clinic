import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import { createAppointment } from "../../services/appointment.service";

interface Slot {
  start: string;
  end: string;
}

interface Schedule {
  id: number;
  date: string;
  slots: Slot[];
}

const BookAppointmentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [availableHours, setAvailableHours] = useState<string[]>([]);

  const loadHours = async () => {
    if (!date) return;

    try {
      const res = await API.get(`/dentist-schedules/dentist/${id}`);
      const schedules: Schedule[] = res.data;

      const schedule = schedules.find((s) => s.date === date);

      if (!schedule) {
        setAvailableHours([]);
        return;
      }

      const hours: string[] = [];

      schedule.slots.forEach((slot) => {
        let start = parseInt(slot.start.split(":")[0]);
        const end = parseInt(slot.end.split(":")[0]);

        while (start < end) {
          hours.push(`${start.toString().padStart(2, "0")}:00`);
          start++;
        }
      });

      setAvailableHours(hours);
    } catch {
      setAvailableHours([]);
    }
  };

  useEffect(() => {
    loadHours();
  }, [date]);

  const handleSubmit = async () => {
    try {
      await createAppointment({
        dentistId: Number(id),
        date,
        time: selectedTime,
        reason: "Consulta",
      });

      navigate("/patient/appointments");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Error al crear cita");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.title}>Reservar cita</h2>

        <p style={styles.subtitle}>
          Selecciona una fecha y horario disponible
        </p>

        <input
          type="date"
          value={date}
          style={styles.input}
          onChange={(e) => setDate(e.target.value)}
        />

        <div style={styles.section}>
          Horas disponibles
        </div>

        <div style={styles.hoursGrid}>
          {availableHours.length === 0 ? (
            <div style={styles.empty}>
              No hay horarios disponibles
            </div>
          ) : (
            availableHours.map((h) => (
              <button
                key={h}
                onClick={() => setSelectedTime(h)}
                style={{
                  ...styles.hourBtn,
                  background:
                    selectedTime === h ? "#7B1E3A" : "#fff",
                  color:
                    selectedTime === h ? "#fff" : "#1F1F1F",
                  borderColor:
                    selectedTime === h ? "#7B1E3A" : "#E6E0DA",
                }}
              >
                {h}
              </button>
            ))
          )}
        </div>

        <button
          style={{
            ...styles.confirmBtn,
            opacity: selectedTime && date ? 1 : 0.6,
            cursor: selectedTime && date ? "pointer" : "not-allowed",
          }}
          disabled={!selectedTime || !date}
          onClick={handleSubmit}
        >
          Confirmar cita
        </button>

      </div>
    </div>
  );
};

export default BookAppointmentPage;

/* ===================== STYLES ===================== */

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "20px",
    background: "#F6F4F2",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "100%",
    maxWidth: "520px",
    background: "#FFFFFF",
    border: "1px solid #E6E0DA",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 10px 25px rgba(123, 30, 58, 0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "20px",
    fontWeight: 700,
  },

  subtitle: {
    margin: 0,
    color: "#6B7280",
    fontSize: "13px",
  },

  section: {
    marginTop: "10px",
    fontSize: "14px",
    fontWeight: 600,
    color: "#1F1F1F",
  },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #E6E0DA",
    outline: "none",
  },

  hoursGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(90px, 1fr))",
    gap: "10px",
    marginTop: "10px",
  },

  hourBtn: {
    padding: "10px",
    border: "1px solid #E6E0DA",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "0.2s",
    fontWeight: 500,
  },

  confirmBtn: {
    marginTop: "20px",
    width: "100%",
    background: "#7B1E3A",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: 600,
    transition: "0.2s",
  },

  empty: {
    gridColumn: "1 / -1",
    textAlign: "center",
    color: "#6B7280",
    fontSize: "13px",
    padding: "10px",
  },
};