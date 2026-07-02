import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import type {
  DaySchedule,
  TimeSlot,
} from "../../interfaces/schedule.interfaces";

import {
  getSchedulesByDentist,
  saveScheduleByDentist,
} from "../../services/dentistSchedule.service";

import type { Value } from "react-calendar/dist/shared/types.js";

const DentistSchedulePage = () => {
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const [modalOpen, setModalOpen] = useState(false);

  const [newSlot, setNewSlot] = useState<TimeSlot>({
    start: "",
    end: "",
  });

  const [saving, setSaving] = useState(false);

  const dentistId = Number(localStorage.getItem("dentistId"));

  useEffect(() => {
    loadSchedule();
  }, []);

  const loadSchedule = async () => {
    try {
      const data = await getSchedulesByDentist(dentistId);

      if (data) {
        setSchedule(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const selectedDateString = formatDate(selectedDate);

  const currentDay = schedule.find(
    (item) =>
      item.day === selectedDateString ||
      (item as any).date === selectedDateString
  );

  const toggleDateEnabled = () => {
    const exists = schedule.find(
      (item) =>
        item.day === selectedDateString ||
        (item as any).date === selectedDateString
    );

    if (exists) {
      const updated = schedule.map((item) => {
        if (
          item.day === selectedDateString ||
          (item as any).date === selectedDateString
        ) {
          return {
            ...item,
            enabled: !item.enabled,
          };
        }

        return item;
      });

      setSchedule(updated);
      return;
    }

    const newDay: DaySchedule = {
      day: selectedDateString,
      enabled: true,
      slots: [],
    } as DaySchedule;

    setSchedule([...schedule, newDay]);
  };

  const openModal = () => {
    if (!currentDay?.enabled) {
      alert("Primero habilita esta fecha");
      return;
    }

    setNewSlot({
      start: "",
      end: "",
    });

    setModalOpen(true);
  };

  const addSlot = () => {
    if (!newSlot.start || !newSlot.end) {
      alert("Debes ingresar hora inicio y fin");
      return;
    }

    if (newSlot.start >= newSlot.end) {
      alert("La hora inicial debe ser menor");
      return;
    }

    const exists = schedule.find(
      (item) =>
        item.day === selectedDateString ||
        (item as any).date === selectedDateString
    );

    if (!exists) {
      const newDay: DaySchedule = {
        day: selectedDateString,
        enabled: true,
        slots: [newSlot],
      } as DaySchedule;

      setSchedule([...schedule, newDay]);
      setModalOpen(false);
      return;
    }

    const updated = schedule.map((item) => {
      if (
        item.day !== selectedDateString &&
        (item as any).date !== selectedDateString
      ) {
        return item;
      }

      const duplicated = item.slots.some(
        (slot) =>
          slot.start === newSlot.start &&
          slot.end === newSlot.end
      );

      if (duplicated) {
        alert("Ese horario ya existe");
        return item;
      }

      return {
        ...item,
        slots: [...item.slots, newSlot],
      };
    });

    setSchedule(updated);
    setModalOpen(false);
  };

  const removeSlot = (slotIndex: number) => {
    const updated = schedule.map((item) => {
      if (
        item.day !== selectedDateString &&
        (item as any).date !== selectedDateString
      ) {
        return item;
      }

      const slots = [...item.slots];
      slots.splice(slotIndex, 1);

      return {
        ...item,
        slots,
      };
    });

    setSchedule(updated);
  };

  const handleSaveSchedule = async () => {
    try {
      setSaving(true);

      await saveSchedulesByDentist(
        dentistId,
        schedule
      );

      alert("Horario guardado correctamente");
    } catch (error) {
      console.error(error);
      alert("Error al guardar horario");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>
        ⏰ Disponibilidad del Dentista
      </h2>

      <div style={styles.calendarContainer}>
        <Calendar
          value={selectedDate}
          onChange={(value: Value) => {
            if (value instanceof Date) {
              setSelectedDate(value);
            }
          }}
        />
      </div>

      <div style={styles.card}>
        <h3>
          📅 Fecha seleccionada: {selectedDateString}
        </h3>

        <label style={styles.day}>
          <input
            type="checkbox"
            checked={currentDay?.enabled || false}
            onChange={toggleDateEnabled}
          />

          Disponible ese día
        </label>

        <div style={styles.slots}>
          {currentDay?.slots?.map((slot, idx) => (
            <div key={idx} style={styles.slot}>
              <span>
                🕒 {slot.start} - {slot.end}
              </span>

              <button
                style={styles.deleteBtn}
                onClick={() => removeSlot(idx)}
              >
                ❌
              </button>
            </div>
          ))}

          <button
            style={{
              ...styles.addBtn,
              opacity: currentDay?.enabled ? 1 : 0.5,
            }}
            onClick={openModal}
          >
            + Agregar horario
          </button>
        </div>
      </div>

      <button
        style={styles.saveBtn}
        onClick={handleSaveSchedule}
        disabled={saving}
      >
        {saving
          ? "Guardando..."
          : "💾 Guardar horario"}
      </button>

      {modalOpen && (
        <div style={styles.modalBg}>
          <div style={styles.modal}>
            <h3>Agregar horario</h3>

            <div style={styles.modalInputs}>
              <input
                type="time"
                value={newSlot.start}
                onChange={(e) =>
                  setNewSlot({
                    ...newSlot,
                    start: e.target.value,
                  })
                }
              />

              <span>a</span>

              <input
                type="time"
                value={newSlot.end}
                onChange={(e) =>
                  setNewSlot({
                    ...newSlot,
                    end: e.target.value,
                  })
                }
              />
            </div>

            <div style={styles.modalActions}>
              <button
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancelar
              </button>

              <button onClick={addSlot}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  title: {
    color: "var(--primary)",
  },

  calendarContainer: {
    display: "flex",
    justifyContent: "center",
  },

  card: {
    background: "white",
    borderRadius: "12px",
    padding: "20px",
    border: "1px solid #ddd",
  },

  day: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "15px",
  },

  slots: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  slot: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    borderRadius: "8px",
    background: "#f5f5f5",
  },

  addBtn: {
    background: "var(--primary)",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  deleteBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },

  saveBtn: {
    background: "var(--primary)",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  modalBg: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  modalInputs: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    justifyContent: "space-between",
  },

  modalActions: {
    display: "flex",
    justifyContent: "space-between",
  },
};

export default DentistSchedulePage;