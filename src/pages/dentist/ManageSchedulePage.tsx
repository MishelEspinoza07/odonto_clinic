import { useEffect, useState } from "react";
import {
  getMySchedules,
  deleteSchedule,
  saveScheduleByDentist,
} from "../../services/dentistSchedule.service";
import { IconClock, IconCalendar } from "../../components/icons/Icons";

interface Slot {
  start: string;
  end: string;
}

interface Schedule {
  id?: number;
  date: string;
  slots: Slot[];
}

const DAY_LABEL = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const formatDate = (isoDate: string) => {
  // Evita el corrimiento de un día por zona horaria al construir el Date
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  const label = DAY_LABEL.format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
};

/* ==========================================================
   SELECTOR DE FECHA POR DÍA / MES / AÑO
   (reemplaza al <input type="date"> nativo: al escribir el
   año a mano el navegador a veces confirma un valor mal
   formado, ej. "2026" termina guardado como "1926". Con
   selects esto es imposible.)
   ========================================================== */

const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

const daysInMonth = (year: number, month: number) =>
  new Date(year, month, 0).getDate();

const buildIsoDate = (year: number, month: number, day: number) =>
  `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

const parseIsoDate = (iso: string) => {
  const [y, m, d] = (iso || "").split("-").map(Number);
  const now = new Date();
  return {
    year: y || now.getFullYear(),
    month: m || now.getMonth() + 1,
    day: d || now.getDate(),
  };
};

const HOURS_12 = Array.from({ length: 12 }, (_, i) => i + 1); // 1..12
// Minutos cada 15: 00, 15, 30, 45 (mucho más rápido de elegir que 0-59)
const MINUTES_15 = [0, 15, 30, 45];
const PERIODS = [
  { value: "AM", label: "a. m." },
  { value: "PM", label: "p. m." },
];

const parseTimeValue = (value: string) => {
  if (!value) return { hour12: "", minute: "", period: "" };
  const [hStr, mStr] = value.split(":");
  const h24 = Number(hStr);
  const period = h24 < 12 ? "AM" : "PM";
  const hour12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return { hour12: String(hour12), minute: mStr, period };
};

const buildTimeValue = (hour12: string, minute: string, period: string) => {
  if (!hour12 || minute === "" || !period) return "";
  let h = Number(hour12) % 12;
  if (period === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${minute}`;
};

interface DateFieldsProps {
  value: string;
  onChange: (iso: string) => void;
}

const DateFields = ({ value, onChange }: DateFieldsProps) => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  const { year, month, day } = parseIsoDate(value);

  const years = [currentYear, currentYear + 1, currentYear + 2];

  const months = MONTHS.map((label, i) => ({ value: i + 1, label })).filter(
    (m) => year > currentYear || m.value >= currentMonth
  );

  const maxDay = daysInMonth(year, month);
  const minDay = year === currentYear && month === currentMonth ? currentDay : 1;

  const days = Array.from(
    { length: Math.max(maxDay - minDay + 1, 1) },
    (_, i) => minDay + i
  );

  const update = (newYear: number, newMonth: number, newDay: number) => {
    const clampedDay = Math.min(newDay, daysInMonth(newYear, newMonth));
    onChange(buildIsoDate(newYear, newMonth, clampedDay));
  };

  return (
    <div style={styles.dateFieldsRow}>
      <select
        value={day}
        onChange={(e) => update(year, month, Number(e.target.value))}
        style={styles.dateSelect}
        aria-label="Día"
      >
        {days.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      <select
        value={month}
        onChange={(e) => update(year, Number(e.target.value), day)}
        style={styles.dateSelectMonth}
        aria-label="Mes"
      >
        {months.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>

      <select
        value={year}
        onChange={(e) => update(Number(e.target.value), month, day)}
        style={styles.dateSelect}
        aria-label="Año"
      >
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
};

interface TimeFieldsProps {
  value: string;
  onChange: (value: string) => void;
}

const TimeFields = ({ value, onChange }: TimeFieldsProps) => {
  // Estado local: guarda lo que el usuario va eligiendo (hora, minuto, am/pm)
  // por separado, para que no se borre mientras completa los otros campos.
  // Solo se sincroniza con "value" cuando este cambia desde afuera
  // (por ejemplo al reiniciar el formulario o al replicar un horario).
  const [local, setLocal] = useState(() => parseTimeValue(value));

  useEffect(() => {
    setLocal(parseTimeValue(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const update = (h: string, m: string, p: string) => {
    setLocal({ hour12: h, minute: m, period: p });
    onChange(buildTimeValue(h, m, p));
  };

  return (
    <div style={styles.timeFieldsRow}>
      <select
        value={local.hour12}
        onChange={(e) => update(e.target.value, local.minute, local.period)}
        style={styles.timeSelect}
        aria-label="Hora"
      >
        <option value="">HH</option>
        {HOURS_12.map((h) => (
          <option key={h} value={h}>
            {String(h).padStart(2, "0")}
          </option>
        ))}
      </select>

      <span style={styles.timeColon}>:</span>

      <select
        value={local.minute}
        onChange={(e) => update(local.hour12, e.target.value, local.period)}
        style={styles.timeSelect}
        aria-label="Minutos"
      >
        <option value="">MM</option>
        {MINUTES_15.map((m) => (
          <option key={m} value={String(m).padStart(2, "0")}>
            {String(m).padStart(2, "0")}
          </option>
        ))}
      </select>

      <select
        value={local.period}
        onChange={(e) => update(local.hour12, local.minute, e.target.value)}
        style={styles.timeSelectPeriod}
        aria-label="AM o PM"
      >
        <option value="">--</option>
        {PERIODS.map((p) => (
          <option key={p.value} value={p.value}>
            {p.label}
          </option>
        ))}
      </select>
    </div>
  );
};

const ManageSchedulePage = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loadingList, setLoadingList] = useState(true);

  const [date, setDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [slots, setSlots] = useState<Slot[]>([{ start: "", end: "" }]);
  const [saving, setSaving] = useState(false);

  const [replicateOpen, setReplicateOpen] = useState(false);
  const [replicateTargetDate, setReplicateTargetDate] = useState("");
  const [replicateSourceId, setReplicateSourceId] = useState<string>("");
  const [replicatedNote, setReplicatedNote] = useState("");
  const [savedNote, setSavedNote] = useState("");

  const loadSchedules = async () => {
    try {
      setLoadingList(true);
      const data = await getMySchedules();
      setSchedules(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadSchedules();
  }, []);

  const addSlot = () => {
    setSavedNote("");
    setSlots([...slots, { start: "", end: "" }]);
  };

  const removeSlot = (index: number) => {
    if (slots.length === 1) return;
    setSavedNote("");
    setSlots(slots.filter((_, i) => i !== index));
  };

  const updateSlot = (index: number, field: keyof Slot, value: string) => {
    setSavedNote("");
    const updated = [...slots];
    updated[index][field] = value;
    setSlots(updated);
  };

  const handleDateChange = (value: string) => {
    setSavedNote("");
    setDate(value);
  };

  // Horario creado más recientemente (mayor id = el último que guardaste)
  const lastSchedule =
    schedules.length > 0
      ? [...schedules].sort((a, b) => (b.id ?? 0) - (a.id ?? 0))[0]
      : null;

  const openReplicateModal = () => {
    setReplicateTargetDate(date || new Date().toISOString().split("T")[0]);
    setReplicateSourceId(lastSchedule ? String(lastSchedule.id) : "");
    setReplicateOpen(true);
  };

  const handleApplyReplicate = () => {
    const source = schedules.find(
      (s) => String(s.id) === replicateSourceId
    );

    if (!replicateTargetDate || !source) return;

    setDate(replicateTargetDate);
    setSlots(source.slots.map((s) => ({ ...s })));
    setReplicatedNote(
      `Horario de ${formatDate(source.date)} aplicado al ${formatDate(
        replicateTargetDate
      )}. Revisa los bloques antes de guardar.`
    );
    setReplicateOpen(false);
  };

  const handleSave = async () => {
    if (!date) return alert("Selecciona fecha");

    const invalid = slots.some((s) => !s.start || !s.end);
    if (invalid) return alert("Completa todos los horarios");

    try {
      setSaving(true);
      await saveScheduleByDentist({ date, slots });

      setSavedNote(`Horario guardado para el ${formatDate(date)}.`);
      setSlots([{ start: "", end: "" }]);
      setReplicatedNote("");
      await loadSchedules();
    } catch (err: any) {
      console.error(err);
      alert(err?.response?.data?.message || "Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (!confirm("¿Eliminar este horario?")) return;

    try {
      await deleteSchedule(id);
      loadSchedules();
    } catch (err) {
      console.error(err);
    }
  };

  const sortedSchedules = [...schedules].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Mis Horarios</h1>
          <p style={styles.subtitle}>
            Define los días y bloques horarios en los que atiendes citas.
          </p>
        </div>
      </div>

      <div style={styles.layout}>
        {/* CREAR HORARIO */}
        <div style={styles.formCard}>
          <div style={styles.formCardHeader}>
            <div style={styles.formIcon}>
              <IconCalendar size={20} color="#FFFFFF" />
            </div>
            <div>
              <h2 style={styles.formTitle}>Nuevo horario</h2>
              <p style={styles.formSubtitle}>
                Elige el día y agrega tus bloques disponibles
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openReplicateModal}
            disabled={schedules.length === 0}
            style={{
              ...styles.replicateTrigger,
              opacity: schedules.length === 0 ? 0.5 : 1,
              cursor: schedules.length === 0 ? "not-allowed" : "pointer",
            }}
          >
            <span style={styles.replicateTriggerIcon}>
              <IconCalendar size={18} color="#7B1E3A" />
            </span>
            <span>
              <strong style={{ display: "block" }}>
                Replicar un horario existente
              </strong>
              <span style={styles.replicateTriggerSub}>
                Copia los bloques de otro día y elige para cuándo
              </span>
            </span>
          </button>

          {replicatedNote && (
            <p style={styles.replicatedNote}>{replicatedNote}</p>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Fecha</label>
            <DateFields value={date} onChange={handleDateChange} />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Bloques horarios</label>
            <p style={styles.helperText}>
              Indica desde y hasta qué hora atiendes en cada bloque. Puedes
              agregar más de uno si tienes un descanso al medio día.
            </p>
          </div>

          <div style={styles.slotsWrapper}>
            {slots.map((slot, i) => (
              <div key={i} style={styles.slotCard}>
                <div style={styles.slotCardHeader}>
                  <span style={styles.slotCardTitle}>
                    <IconClock size={14} color="#7B1E3A" />
                    Bloque {i + 1}
                  </span>
                  <button
                    type="button"
                    style={{
                      ...styles.removeSlotBtn,
                      opacity: slots.length === 1 ? 0.35 : 1,
                      cursor: slots.length === 1 ? "not-allowed" : "pointer",
                    }}
                    onClick={() => removeSlot(i)}
                    disabled={slots.length === 1}
                    aria-label="Eliminar bloque"
                  >
                    ✕
                  </button>
                </div>

                <div style={styles.slotTimesRow}>
                  <div style={styles.timeGroup}>
                    <span style={styles.timeGroupLabel}>Desde</span>
                    <TimeFields
                      value={slot.start}
                      onChange={(v) => updateSlot(i, "start", v)}
                    />
                  </div>

                  <span style={styles.slotSeparator}>→</span>

                  <div style={styles.timeGroup}>
                    <span style={styles.timeGroupLabel}>Hasta</span>
                    <TimeFields
                      value={slot.end}
                      onChange={(v) => updateSlot(i, "end", v)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button type="button" onClick={addSlot} style={styles.secondaryBtn}>
            + Agregar bloque
          </button>

          {savedNote && <p style={styles.savedNote}>{savedNote}</p>}

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            style={{
              ...styles.primaryBtn,
              opacity: saving ? 0.7 : 1,
            }}
          >
            {saving ? "Guardando..." : "Guardar horario"}
          </button>
        </div>

        {/* LISTADO */}
        <div style={styles.listSection}>
          <h2 style={styles.listTitle}>
            Horarios guardados
            {!loadingList && (
              <span style={styles.countBadge}>{sortedSchedules.length}</span>
            )}
          </h2>

          {loadingList ? (
            <div style={styles.empty}>Cargando horarios...</div>
          ) : sortedSchedules.length === 0 ? (
            <div style={styles.empty}>
              <IconCalendar size={30} color="#D9AEBB" />
              <p style={{ margin: "10px 0 0" }}>
                Todavía no has registrado ningún horario.
              </p>
            </div>
          ) : (
            <div style={styles.grid}>
              {sortedSchedules.map((s) => (
                <div key={s.id} style={styles.scheduleCard}>
                  <div style={styles.scheduleTopRow}>
                    <div style={styles.dateBadge}>
                      <IconCalendar size={16} color="#7B1E3A" />
                    </div>
                    <strong style={styles.scheduleDate}>
                      {formatDate(s.date)}
                    </strong>
                  </div>

                  <div style={styles.slotsList}>
                    {s.slots.map((slot, i) => (
                      <span key={i} style={styles.slotBadge}>
                        <IconClock size={13} color="#7B1E3A" />
                        {slot.start} - {slot.end}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => handleDelete(s.id)}
                    style={styles.deleteBtn}
                  >
                    Eliminar horario
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MODAL: REPLICAR HORARIO */}
      {replicateOpen && (
        <div style={styles.overlay} onClick={() => setReplicateOpen(false)}>
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>Replicar horario</h2>
                <p style={styles.modalSubtitle}>
                  Copia los bloques de un día ya registrado y aplícalos a
                  la fecha que quieras.
                </p>
              </div>
              <button
                type="button"
                style={styles.modalCloseBtn}
                onClick={() => setReplicateOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* PASO 1: FECHA DESTINO (editable) */}
            <div style={styles.modalStep}>
              <label style={styles.label}>
                1. ¿Para qué fecha quieres crearlo?
              </label>
              <DateFields
                value={replicateTargetDate}
                onChange={setReplicateTargetDate}
              />
            </div>

            {/* PASO 2: ELEGIR HORARIO ORIGEN */}
            <div style={styles.modalStep}>
              <label style={styles.label}>
                2. ¿Qué horario quieres copiar?
              </label>

              <div style={styles.sourceList}>
                {[...schedules]
                  .sort((a, b) => (b.id ?? 0) - (a.id ?? 0))
                  .map((s, index) => {
                    const selected = String(s.id) === replicateSourceId;

                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setReplicateSourceId(String(s.id))}
                        style={{
                          ...styles.sourceCard,
                          ...(selected ? styles.sourceCardActive : {}),
                        }}
                      >
                        <div style={styles.sourceCardTop}>
                          <span
                            style={{
                              ...styles.sourceCardDate,
                              color: selected ? "#FFFFFF" : "#5A1028",
                            }}
                          >
                            {formatDate(s.date)}
                          </span>
                          {index === 0 && (
                            <span
                              style={{
                                ...styles.recentTag,
                                ...(selected
                                  ? styles.recentTagActive
                                  : {}),
                              }}
                            >
                              Más reciente
                            </span>
                          )}
                        </div>

                        <div style={styles.sourceCardSlots}>
                          {s.slots.map((slot, i) => (
                            <span
                              key={i}
                              style={{
                                ...styles.sourceSlotChip,
                                ...(selected
                                  ? styles.sourceSlotChipActive
                                  : {}),
                              }}
                            >
                              {slot.start}-{slot.end}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>

            <div style={styles.modalFooter}>
              <button
                type="button"
                style={styles.modalCancelBtn}
                onClick={() => setReplicateOpen(false)}
              >
                Cancelar
              </button>
              <button
                type="button"
                style={{
                  ...styles.modalApplyBtn,
                  opacity:
                    replicateTargetDate && replicateSourceId ? 1 : 0.5,
                  cursor:
                    replicateTargetDate && replicateSourceId
                      ? "pointer"
                      : "not-allowed",
                }}
                disabled={!replicateTargetDate || !replicateSourceId}
                onClick={handleApplyReplicate}
              >
                Aplicar a mi horario
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  header: {
    background: "#FFFFFF",
    padding: "28px 32px",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.10)",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "28px",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "8px",
    color: "#666",
    fontSize: "14px",
  },

  layout: {
    display: "grid",
    gridTemplateColumns: "380px 1fr",
    gap: "24px",
    alignItems: "start",
  },

  formCard: {
    background: "#FFFFFF",
    borderRadius: "20px",
    border: "1px solid #F2DDE5",
    padding: "26px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    boxShadow: "0 10px 28px rgba(123,30,58,.08)",
    position: "sticky",
    top: "20px",
  },

  formCardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "6px",
  },

  formIcon: {
    width: "42px",
    height: "42px",
    minWidth: "42px",
    borderRadius: "12px",
    background: "#7B1E3A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 8px 16px rgba(123,30,58,.25)",
  },

  formTitle: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "17px",
    fontWeight: 700,
  },

  formSubtitle: {
    margin: "3px 0 0",
    color: "#999",
    fontSize: "12.5px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  helperText: {
    margin: "-2px 0 0",
    fontSize: "12px",
    color: "#B98498",
    lineHeight: 1.5,
  },

  replicateTrigger: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#FFF7FA",
    border: "1px dashed #E7C3D0",
    borderRadius: "14px",
    padding: "14px",
    textAlign: "left",
    marginBottom: "4px",
  },

  replicateTriggerIcon: {
    fontSize: "22px",
  },

  replicateTriggerSub: {
    display: "block",
    fontSize: "12px",
    color: "#B98498",
    marginTop: "2px",
    fontWeight: 400,
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(58,14,29,.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    padding: "20px",
  },

  modal: {
    background: "#FFFFFF",
    borderRadius: "20px",
    padding: "26px",
    width: "460px",
    maxWidth: "100%",
    maxHeight: "85vh",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    boxShadow: "0 25px 60px rgba(0,0,0,.3)",
  },

  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "10px",
  },

  modalTitle: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "19px",
    fontWeight: 700,
  },

  modalSubtitle: {
    margin: "6px 0 0",
    color: "#888",
    fontSize: "12.5px",
    lineHeight: 1.4,
  },

  modalCloseBtn: {
    background: "#F6E9ED",
    color: "#7B1E3A",
    border: "none",
    borderRadius: "8px",
    width: "28px",
    height: "28px",
    minWidth: "28px",
    cursor: "pointer",
    fontWeight: 700,
  },

  modalStep: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  sourceList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    maxHeight: "260px",
    overflowY: "auto",
    paddingRight: "2px",
  },

  sourceCard: {
    background: "#FFF7FA",
    border: "1.5px solid #F2DDE5",
    borderRadius: "12px",
    padding: "10px 12px",
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  sourceCardActive: {
    background: "#7B1E3A",
    borderColor: "#7B1E3A",
  },

  sourceCardTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
  },

  sourceCardDate: {
    fontSize: "13.5px",
    fontWeight: 700,
  },

  recentTag: {
    fontSize: "10.5px",
    fontWeight: 700,
    color: "#7B1E3A",
    background: "#F6E9ED",
    padding: "2px 8px",
    borderRadius: "999px",
    textTransform: "uppercase",
    letterSpacing: ".3px",
  },

  recentTagActive: {
    background: "rgba(255,255,255,.2)",
    color: "#FFFFFF",
  },

  sourceCardSlots: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
  },

  sourceSlotChip: {
    fontSize: "11.5px",
    fontWeight: 600,
    color: "#7B1E3A",
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    padding: "3px 8px",
    borderRadius: "999px",
  },

  sourceSlotChipActive: {
    background: "rgba(255,255,255,.15)",
    borderColor: "rgba(255,255,255,.3)",
    color: "#FFFFFF",
  },

  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    borderTop: "1px solid #F5EDEF",
    paddingTop: "16px",
  },

  modalCancelBtn: {
    background: "#FFFFFF",
    color: "#7B1E3A",
    border: "1px solid #E6D6DA",
    borderRadius: "10px",
    padding: "10px 18px",
    fontWeight: 600,
    fontSize: "13.5px",
    cursor: "pointer",
  },

  modalApplyBtn: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    padding: "10px 20px",
    fontWeight: 700,
    fontSize: "13.5px",
  },

  replicatedNote: {
    margin: 0,
    fontSize: "12px",
    color: "#15803D",
    background: "#EAF7EE",
    border: "1px solid #CDEBD6",
    borderRadius: "8px",
    padding: "8px 10px",
    lineHeight: 1.4,
  },

  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#7B1E3A",
  },

  input: {
    padding: "11px 12px",
    borderRadius: "10px",
    border: "1px solid #E6D6DA",
    fontSize: "14px",
    outline: "none",
    background: "#FFF7FA",
    colorScheme: "light",
  },

  dateInputWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#FFF7FA",
    border: "1px solid #E6D6DA",
    borderRadius: "10px",
    padding: "10px 12px",
  },

  dateInput: {
    border: "none",
    background: "transparent",
    outline: "none",
    fontSize: "14px",
    flex: 1,
    colorScheme: "light",
  },

  dateFieldsRow: {
    display: "grid",
    gridTemplateColumns: "70px 1.4fr 90px",
    gap: "8px",
  },

  dateSelect: {
    padding: "10px 6px",
    borderRadius: "10px",
    border: "1px solid #E6D6DA",
    fontSize: "13.5px",
    outline: "none",
    background: "#FFF7FA",
    color: "#333",
    boxSizing: "border-box",
    textAlign: "center",
    textAlignLast: "center",
    cursor: "pointer",
  },

  dateSelectMonth: {
    padding: "10px 6px",
    borderRadius: "10px",
    border: "1px solid #E6D6DA",
    fontSize: "13.5px",
    outline: "none",
    background: "#FFF7FA",
    color: "#333",
    boxSizing: "border-box",
    cursor: "pointer",
  },

  savedNote: {
    margin: 0,
    fontSize: "13px",
    fontWeight: 600,
    color: "#15803D",
    background: "#EAF7EE",
    border: "1px solid #CDEBD6",
    borderRadius: "10px",
    padding: "10px 12px",
    textAlign: "center",
  },

  secondaryBtn: {
    background: "#FFFFFF",
    color: "#7B1E3A",
    border: "1.5px dashed #D9AEBB",
    borderRadius: "12px",
    padding: "11px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13.5px",
  },

  primaryBtn: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "12px",
    padding: "13px",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "14px",
    marginTop: "4px",
    boxShadow: "0 10px 20px rgba(123,30,58,.22)",
  },

  listSection: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  listTitle: {
    color: "#7B1E3A",
    fontSize: "18px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    gap: "10px",
    margin: 0,
  },

  countBadge: {
    background: "#F6E9ED",
    color: "#7B1E3A",
    fontSize: "13px",
    fontWeight: 700,
    borderRadius: "999px",
    padding: "2px 10px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "16px",
  },

  scheduleCard: {
    background: "#FFFFFF",
    borderRadius: "16px",
    border: "1px solid #F2DDE5",
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    boxShadow: "0 8px 20px rgba(123,30,58,.06)",
    transition: "transform .2s ease, box-shadow .2s ease",
  },

  scheduleTopRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  dateBadge: {
    width: "34px",
    height: "34px",
    minWidth: "34px",
    borderRadius: "10px",
    background: "#F6E9ED",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  scheduleDate: {
    color: "#5A1028",
    fontSize: "14.5px",
    lineHeight: 1.3,
  },

  slotsList: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },

  slotBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    background: "#FFF7FA",
    border: "1px solid #F2DDE5",
    color: "#7B1E3A",
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "12.5px",
    fontWeight: 600,
  },

  deleteBtn: {
    background: "transparent",
    color: "#B91C1C",
    border: "1px solid #F3C7C7",
    borderRadius: "10px",
    padding: "9px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13px",
    marginTop: "auto",
  },

  empty: {
    background: "#FFFFFF",
    borderRadius: "18px",
    border: "1px dashed rgba(123,30,58,.25)",
    padding: "50px 20px",
    textAlign: "center",
    color: "#B98498",
    fontWeight: 500,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  slotsWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  slotCard: {
    background: "#FFF7FA",
    border: "1px solid #F2DDE5",
    borderRadius: "16px",
    padding: "12px 14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  slotCardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  slotCardTitle: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12.5px",
    fontWeight: 700,
    color: "#7B1E3A",
    textTransform: "uppercase",
    letterSpacing: ".3px",
  },

  slotTimesRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: "10px",
    flexWrap: "wrap",
  },

  timeGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  timeGroupLabel: {
    fontSize: "10.5px",
    fontWeight: 700,
    color: "#B98498",
    textTransform: "uppercase",
    letterSpacing: ".4px",
  },

  timeFieldsRow: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },

  timeSelect: {
    padding: "8px 6px",
    borderRadius: "9px",
    border: "1px solid #E6D6DA",
    fontSize: "13px",
    fontWeight: 600,
    outline: "none",
    background: "#FFFFFF",
    color: "#5A1028",
    width: "66px",
    minWidth: "66px",
    boxSizing: "border-box",
    textAlign: "center",
    textAlignLast: "center",
    cursor: "pointer",
  },

  timeColon: {
    color: "#B98498",
    fontWeight: 700,
    fontSize: "13px",
  },

  timeSelectPeriod: {
    padding: "8px 6px",
    borderRadius: "9px",
    border: "1px solid #E6D6DA",
    fontSize: "11.5px",
    fontWeight: 600,
    outline: "none",
    background: "#FFFFFF",
    color: "#5A1028",
    width: "66px",
    minWidth: "66px",
    boxSizing: "border-box",
    textAlign: "center",
    textAlignLast: "center",
    cursor: "pointer",
  },

  slotSeparator: {
    color: "#B98498",
    fontSize: "16px",
    fontWeight: 700,
    paddingBottom: "8px",
  },

  removeSlotBtn: {
    background: "#FBEAEA",
    color: "#B91C1C",
    border: "none",
    borderRadius: "50%",
    width: "24px",
    height: "24px",
    minWidth: "24px",
    fontWeight: 700,
    fontSize: "11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1,
  },
};

export default ManageSchedulePage;
