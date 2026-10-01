import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import { createAppointment } from "../../services/appointment.service";
import { getDentistById } from "../../services/dentist.service";
import type { Dentist } from "../../interfaces/dentist.interfaces";
import { IconCalendar, IconClock, IconTooth } from "../../components/icons/Icons";

interface Slot {
  start: string;
  end: string;
}

interface Schedule {
  id: number;
  date: string;
  slots: Slot[];
}

const DAY_LABEL = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const SHORT_DAY_LABEL = new Intl.DateTimeFormat("es-ES", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

const formatDate = (isoDate: string) => {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  const label = DAY_LABEL.format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const formatShortDate = (isoDate: string) => {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  const label = SHORT_DAY_LABEL.format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const groupHours = (hours: string[]) => {
  const groups: { label: string; hours: string[] }[] = [
    { label: "Mañana", hours: [] },
    { label: "Tarde", hours: [] },
    { label: "Noche", hours: [] },
  ];

  hours.forEach((h) => {
    const hour = parseInt(h.split(":")[0]);
    if (hour < 12) groups[0].hours.push(h);
    else if (hour < 18) groups[1].hours.push(h);
    else groups[2].hours.push(h);
  });

  return groups.filter((g) => g.hours.length > 0);
};

const BookAppointmentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dentist, setDentist] = useState<Dentist | null>(null);
  const [loadingDentist, setLoadingDentist] = useState(true);

  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loadingSchedules, setLoadingSchedules] = useState(true);

  const [date, setDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    getDentistById(Number(id))
      .then(setDentist)
      .catch(() => setDentist(null))
      .finally(() => setLoadingDentist(false));
  }, [id]);

  useEffect(() => {
    if (!id) return;

    const loadSchedules = async () => {
      try {
        setLoadingSchedules(true);
        const res = await API.get(`/dentist-schedules/dentist/${id}`);
        const data: Schedule[] = res.data;

        // Solo fechas de hoy en adelante, ordenadas de la más próxima a la más lejana
        const today = new Date().toISOString().split("T")[0];
        const upcoming = data
          .filter((s) => s.date >= today)
          .sort((a, b) => a.date.localeCompare(b.date));

        setSchedules(upcoming);
      } catch {
        setSchedules([]);
      } finally {
        setLoadingSchedules(false);
      }
    };

    loadSchedules();
  }, [id]);

  const selectedSchedule = schedules.find((s) => s.date === date) || null;

  const availableHours: string[] = selectedSchedule
    ? (() => {
        const hours: string[] = [];
        selectedSchedule.slots.forEach((slot) => {
          let start = parseInt(slot.start.split(":")[0]);
          const end = parseInt(slot.end.split(":")[0]);
          while (start < end) {
            hours.push(`${start.toString().padStart(2, "0")}:00`);
            start++;
          }
        });
        return hours;
      })()
    : [];

  const handleSelectDate = (isoDate: string) => {
    setDate(isoDate);
    setSelectedTime("");
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);

      await createAppointment({
        dentistId: Number(id),
        date,
        time: selectedTime,
        reason: "Consulta",
      });

      navigate("/patient/appointments");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Error al crear cita");
    } finally {
      setSubmitting(false);
    }
  };

  const initials = (dentist?.user?.name || "")
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const canConfirm = Boolean(date && selectedTime);
  const hourGroups = groupHours(availableHours);

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div style={styles.layout}>
        {/* COLUMNA IZQUIERDA: DENTISTA */}
        <div style={styles.dentistCard}>
          {loadingDentist ? (
            <p style={styles.muted}>Cargando datos del odontólogo...</p>
          ) : dentist ? (
            <>
              <div style={styles.avatar}>
                {initials || <IconTooth size={26} color="#7B1E3A" />}
              </div>

              <h2 style={styles.dentistName}>{dentist.user?.name}</h2>

              <span style={styles.specialtyBadge}>
                {dentist.specialty || "Odontología general"}
              </span>

              <div style={styles.dentistInfo}>
                {dentist.location && (
                  <div style={styles.infoRow}>
                    <span>{dentist.location}</span>
                  </div>
                )}

                <div style={styles.infoRow}>
                  <span>{dentist.yearOfExperience ?? 0} años de experiencia</span>
                </div>

                {dentist.phone && (
                  <div style={styles.infoRow}>
                    <span>{dentist.phone}</span>
                  </div>
                )}
              </div>

              {dentist.description && (
                <p style={styles.description}>{dentist.description}</p>
              )}
            </>
          ) : (
            <p style={styles.muted}>No se pudo cargar el odontólogo.</p>
          )}
        </div>

        {/* COLUMNA DERECHA: RESERVA */}
        <div style={styles.bookingCard}>
          <h1 style={styles.title}>Reservar cita</h1>
          <p style={styles.subtitle}>
            Elige una fecha y un horario disponible para tu consulta.
          </p>

          {/* PASO 1: FECHA */}
          <div style={styles.step}>
            <div style={styles.stepHeader}>
              <span style={styles.stepNumber}>1</span>
              <span style={styles.stepLabel}>Elige la fecha</span>
            </div>

            {loadingSchedules ? (
              <div style={styles.placeholderBox}>Cargando fechas disponibles...</div>
            ) : schedules.length === 0 ? (
              <div style={styles.emptyBox}>
                <IconCalendar size={26} color="#D9AEBB" />
                <p style={{ margin: "10px 0 0" }}>
                  Este odontólogo no tiene fechas disponibles por el momento.
                </p>
              </div>
            ) : (
              <div style={styles.dateGrid}>
                {schedules.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectDate(s.date)}
                    style={{
                      ...styles.dateBtn,
                      ...(date === s.date ? styles.dateBtnActive : {}),
                    }}
                  >
                    <IconCalendar
                      size={14}
                      color={date === s.date ? "#FFFFFF" : "#7B1E3A"}
                    />
                    {formatShortDate(s.date)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PASO 2: HORARIO */}
          <div style={styles.step}>
            <div style={styles.stepHeader}>
              <span style={styles.stepNumber}>2</span>
              <span style={styles.stepLabel}>Elige el horario</span>
            </div>

            {!date ? (
              <div style={styles.placeholderBox}>
                Selecciona primero una fecha para ver los horarios
                disponibles.
              </div>
            ) : availableHours.length === 0 ? (
              <div style={styles.emptyBox}>
                <IconClock size={26} color="#D9AEBB" />
                <p style={{ margin: "10px 0 0" }}>
                  El odontólogo no tiene horarios disponibles ese día.
                  Prueba con otra fecha.
                </p>
              </div>
            ) : (
              <div style={styles.hourGroups}>
                {hourGroups.map((group) => (
                  <div key={group.label}>
                    <p style={styles.groupLabel}>{group.label}</p>
                    <div style={styles.hoursGrid}>
                      {group.hours.map((h) => (
                        <button
                          key={h}
                          onClick={() => setSelectedTime(h)}
                          style={{
                            ...styles.hourBtn,
                            ...(selectedTime === h
                              ? styles.hourBtnActive
                              : {}),
                          }}
                        >
                          <IconClock
                            size={14}
                            color={selectedTime === h ? "#FFFFFF" : "#7B1E3A"}
                          />
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RESUMEN + CONFIRMAR (después de elegir fecha y hora) */}
          {canConfirm && (
            <div style={styles.summaryBox}>
              <span style={styles.summaryLabel}>Vas a reservar</span>
              <strong style={styles.summaryValue}>
                {formatDate(date)} a las {selectedTime}
              </strong>
              {dentist && (
                <span style={styles.summarySub}>
                  con {dentist.user?.name}
                </span>
              )}
            </div>
          )}

          <button
            style={{
              ...styles.confirmBtn,
              opacity: canConfirm && !submitting ? 1 : 0.5,
              cursor: canConfirm && !submitting ? "pointer" : "not-allowed",
            }}
            disabled={!canConfirm || submitting}
            onClick={handleSubmit}
          >
            {submitting ? "Reservando..." : "Confirmar cita"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookAppointmentPage;

/* ===================== STYLES ===================== */

const styles: Record<string, React.CSSProperties> = {
  page: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  backBtn: {
    alignSelf: "flex-start",
    background: "#FFFFFF",
    color: "#7B1E3A",
    border: "1px solid #F2DDE5",
    borderRadius: "10px",
    padding: "9px 16px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13.5px",
    boxShadow: "0 4px 12px rgba(123,30,58,.06)",
  },

  layout: {
    display: "grid",
    gridTemplateColumns: "320px 1fr",
    gap: "22px",
    alignItems: "start",
  },

  /* DENTIST CARD */
  dentistCard: {
    background: "#FFFFFF",
    borderRadius: "20px",
    border: "1px solid #F2DDE5",
    padding: "28px 24px",
    boxShadow: "0 10px 28px rgba(123,30,58,.08)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "10px",
    position: "sticky",
    top: "20px",
  },

  avatar: {
    width: "72px",
    height: "72px",
    borderRadius: "50%",
    background: "#F6E9ED",
    color: "#7B1E3A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: 700,
    marginBottom: "4px",
  },

  dentistName: {
    margin: 0,
    color: "#5A1028",
    fontSize: "19px",
    fontWeight: 700,
  },

  specialtyBadge: {
    background: "#F6E9ED",
    color: "#7B1E3A",
    fontSize: "12.5px",
    fontWeight: 700,
    padding: "5px 14px",
    borderRadius: "999px",
  },

  dentistInfo: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "12px",
    paddingTop: "14px",
    borderTop: "1px solid #F5EDEF",
    textAlign: "left",
  },

  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "13.5px",
    color: "#555",
  },

  description: {
    marginTop: "12px",
    paddingTop: "12px",
    borderTop: "1px solid #F5EDEF",
    fontSize: "13px",
    color: "#777",
    lineHeight: 1.5,
    textAlign: "left",
  },

  muted: {
    color: "#999",
    fontSize: "13.5px",
  },

  /* BOOKING CARD */
  bookingCard: {
    background: "#FFFFFF",
    borderRadius: "20px",
    border: "1px solid #F2DDE5",
    padding: "30px",
    boxShadow: "0 10px 28px rgba(123,30,58,.08)",
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "24px",
    fontWeight: 700,
  },

  subtitle: {
    margin: "-14px 0 0",
    color: "#777",
    fontSize: "14px",
  },

  step: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  stepHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  stepNumber: {
    width: "26px",
    height: "26px",
    minWidth: "26px",
    borderRadius: "50%",
    background: "#7B1E3A",
    color: "#FFFFFF",
    fontSize: "13px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  stepLabel: {
    fontSize: "15px",
    fontWeight: 700,
    color: "#5A1028",
  },

  dateGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
    gap: "10px",
  },

  dateBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: "10px",
    border: "1px solid #E6D6DA",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all .15s ease",
    fontWeight: 600,
    fontSize: "13px",
    background: "#FFFFFF",
    color: "#333",
    textAlign: "center",
  },

  dateBtnActive: {
    background: "#7B1E3A",
    borderColor: "#7B1E3A",
    color: "#FFFFFF",
    boxShadow: "0 8px 16px rgba(123,30,58,.25)",
  },

  placeholderBox: {
    background: "#FFF7FA",
    border: "1px dashed #E7C3D0",
    borderRadius: "12px",
    padding: "18px",
    color: "#B98498",
    fontSize: "13.5px",
    textAlign: "center",
  },

  emptyBox: {
    background: "#FFF7FA",
    border: "1px dashed #E7C3D0",
    borderRadius: "12px",
    padding: "26px 18px",
    color: "#B98498",
    fontSize: "13.5px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  hourGroups: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  groupLabel: {
    margin: "0 0 8px",
    fontSize: "12.5px",
    fontWeight: 700,
    color: "#B98498",
    textTransform: "uppercase",
    letterSpacing: ".5px",
  },

  hoursGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
    gap: "10px",
  },

  hourBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: "10px",
    border: "1px solid #E6D6DA",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all .15s ease",
    fontWeight: 600,
    fontSize: "13.5px",
    background: "#FFFFFF",
    color: "#333",
  },

  hourBtnActive: {
    background: "#7B1E3A",
    borderColor: "#7B1E3A",
    color: "#FFFFFF",
    boxShadow: "0 8px 16px rgba(123,30,58,.25)",
  },

  summaryBox: {
    background: "#FFF7FA",
    border: "1px solid #F2DDE5",
    borderRadius: "14px",
    padding: "16px 18px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  summaryLabel: {
    fontSize: "11.5px",
    fontWeight: 700,
    color: "#B98498",
    textTransform: "uppercase",
    letterSpacing: ".5px",
  },

  summaryValue: {
    color: "#7B1E3A",
    fontSize: "17px",
  },

  summarySub: {
    fontSize: "13px",
    color: "#777",
  },

  confirmBtn: {
    width: "100%",
    background: "#7B1E3A",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    fontWeight: 700,
    fontSize: "15px",
    transition: "0.2s",
    boxShadow: "0 10px 20px rgba(123,30,58,.22)",
  },
};
