import { useEffect, useState } from "react";
import {
  getMySchedules,
  deleteSchedule,
  saveScheduleByDentist
} from "../../services/dentistSchedule.service";

interface Slot {
  start: string;
  end: string;
}

interface Schedule {
  id?: number;
  date: string;
  slots: Slot[];
}

const COLORS = {
  primary: "#7B1E3A",
  primaryDark: "#5A102B",
  bg: "#F7F7F7",
  card: "#FFFFFF",
  border: "#E5E5E5",
  text: "#333",
};

const ManageSchedulePage = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [date, setDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );

  const [slots, setSlots] = useState<Slot[]>([{ start: "", end: "" }]);

  const loadSchedules = async () => {
    try {
      const data = await getMySchedules();
      setSchedules(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadSchedules();
  }, []);

  const addSlot = () => {
    setSlots([...slots, { start: "", end: "" }]);
  };

  const updateSlot = (index: number, field: keyof Slot, value: string) => {
    const updated = [...slots];
    updated[index][field] = value;
    setSlots(updated);
  };

  const handleSave = async () => {
    if (!date) return alert("Selecciona fecha");

    const invalid = slots.some((s) => !s.start || !s.end);
    if (invalid) return alert("Completa todos los horarios");

    try {
      await saveScheduleByDentist({ date, slots });

      alert("Horario guardado");

      setSlots([{ start: "", end: "" }]);
      loadSchedules();
    } catch (err: any) {
      console.error(err);
      alert(err?.response?.data?.message || "Error al guardar");
    }
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;

    try {
      await deleteSchedule(id);
      loadSchedules();
    } catch (err) {
      console.error(err);
    }
  };

  const styles = {
    container: {
      padding: 24,
      background: COLORS.bg,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      color: COLORS.primary,
      marginBottom: 20,
    },
    card: {
      background: COLORS.card,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 10,
      padding: 16,
      marginBottom: 16,
    },
    input: {
      padding: 10,
      marginRight: 10,
      borderRadius: 6,
      border: `1px solid ${COLORS.border}`,
      outline: "none",
    },
    button: {
      padding: "10px 14px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      marginRight: 10,
    },
    primaryBtn: {
      background: COLORS.primary,
      color: "white",
    },
    secondaryBtn: {
      background: "#eee",
      color: "#333",
    },
    dangerBtn: {
      background: "#c0392b",
      color: "white",
    },
    slotRow: {
      display: "flex",
      gap: 10,
      marginBottom: 10,
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Mis Horarios</h2>

      {/* CREAR HORARIO */}
      <div style={styles.card}>
        <h3>Crear nuevo horario</h3>

        <div style={{ marginBottom: 10 }}>
          <label>Fecha</label>
          <br />
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            style={styles.input}
          />
        </div>

        <h4>Slots</h4>

        {slots.map((slot, i) => (
          <div key={i} style={styles.slotRow}>
            <input
              type="time"
              value={slot.start}
              onChange={(e) => updateSlot(i, "start", e.target.value)}
              style={styles.input}
            />
            <input
              type="time"
              value={slot.end}
              onChange={(e) => updateSlot(i, "end", e.target.value)}
              style={styles.input}
            />
          </div>
        ))}

        <button
          onClick={addSlot}
          style={{ ...styles.button, ...styles.secondaryBtn }}
        >
          + Agregar slot
        </button>

        <button
          onClick={handleSave}
          style={{ ...styles.button, ...styles.primaryBtn }}
        >
          Guardar horario
        </button>
      </div>

      {/* LISTADO */}
      <h3 style={{ marginTop: 30, color: COLORS.primaryDark }}>
        Horarios guardados
      </h3>

      {schedules.map((s) => (
        <div key={s.id} style={styles.card}>
          <p>
            <strong> {s.date}</strong>
          </p>

          {s.slots.map((slot, i) => (
            <p key={i}>
               {slot.start} - {slot.end}
            </p>
          ))}

          <button
            onClick={() => handleDelete(s.id)}
            style={{ ...styles.button, ...styles.dangerBtn }}
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
};

export default ManageSchedulePage;