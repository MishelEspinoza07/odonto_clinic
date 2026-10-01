import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getDentists } from "../../services/dentist.service";
import { getSchedulesByDentist } from "../../services/dentistSchedule.service";

import type { Dentist } from "../../interfaces/dentist.interfaces";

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
  primaryDark: "#5A1028",
  accent: "#A63A5B",
  background: "#FFF7FA",
  white: "#FFFFFF",
  border: "#E6E6E6",
  text: "#2E2E2E",
  muted: "#6B6B6B",
};

const DATE_LABEL = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const formatDate = (isoDate: string) => {
  // Evita el corrimiento de un día por zona horaria al construir el Date
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  const label = DATE_LABEL.format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const FindDentistPage = () => {
  const navigate = useNavigate();

  const [dentists, setDentists] = useState<Dentist[]>([]);
  const [filtered, setFiltered] = useState<Dentist[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");

  const [schedules, setSchedules] = useState<Record<number, Schedule[]>>({});

  useEffect(() => {
    loadDentists();
  }, []);

  const loadDentists = async () => {
    try {
      const data = await getDentists();

      setDentists(data);
      setFiltered(data);

      data.forEach((dentist) => {
        loadSchedules(dentist.id);
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadSchedules = async (dentistId: number) => {
    try {
      const data: Schedule[] = await getSchedulesByDentist(dentistId);

      // Solo fechas futuras (o de hoy), ordenadas de la más próxima a la más lejana
      const today = new Date().toISOString().split("T")[0];
      const upcoming = data
        .filter((schedule) => schedule.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date));

      setSchedules((prev) => ({
        ...prev,
        [dentistId]: upcoming,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    let result = dentists;

    if (search) {
      result = result.filter((d) =>
        d.user?.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (specialty) {
      result = result.filter((d) =>
        d.specialty?.toLowerCase().includes(specialty.toLowerCase())
      );
    }

    setFiltered(result);
  }, [search, specialty, dentists]);

  if (loading) {
    return (
      <p
        style={{
          padding: 20,
          color: COLORS.muted,
        }}
      >
        Cargando odontólogos...
      </p>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Buscar odontólogo</h1>

      <p style={styles.subtitle}>
        Encuentra especialistas disponibles en el sistema
      </p>

      <div style={styles.filters}>
        <input
          style={styles.input}
          placeholder="Buscar por nombre"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Especialidad"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
        />
      </div>

      <div style={styles.grid}>
        {filtered.map((dentist) => {
          const dentistSchedules = schedules[dentist.id];

          return (
            <div key={dentist.id} style={styles.card}>
              <h3 style={styles.name}>{dentist.user?.name}</h3>

              <p style={styles.text}>
                <strong>Especialidad:</strong>{" "}
                {dentist.specialty || "No registrada"}
              </p>

              <p style={styles.text}>
                <strong>Licencia:</strong>{" "}
                {dentist.licenseNumber || "No registrada"}
              </p>

              <p style={styles.text}>
                <strong>Experiencia:</strong>{" "}
                {dentist.yearOfExperience || 0} años
              </p>

              <p style={styles.text}>
                <strong>Ubicación:</strong>{" "}
                {dentist.location || "No registrada"}
              </p>

              <p style={styles.text}>
                <strong>Teléfono:</strong>{" "}
                {dentist.phone || "No registrado"}
              </p>

              <p style={styles.text}>
                <strong>Descripción:</strong>{" "}
                {dentist.description || "Sin descripción"}
              </p>

              <hr style={styles.separator} />

              <h4 style={styles.sectionTitle}>Fechas disponibles</h4>

              {!dentistSchedules ? (
                <p style={styles.textMuted}>Cargando horarios...</p>
              ) : dentistSchedules.length === 0 ? (
                <p style={styles.textMuted}>
                  No tiene fechas disponibles por el momento
                </p>
              ) : (
                dentistSchedules.map((schedule) => (
                  <div key={schedule.id ?? schedule.date} style={styles.scheduleBlock}>
                    <strong style={styles.day}>
                      {formatDate(schedule.date)}
                    </strong>

                    {schedule.slots.map((slot, index) => (
                      <div key={index} style={styles.slot}>
                        {slot.start} - {slot.end}
                      </div>
                    ))}
                  </div>
                ))
              )}

              <button
                style={styles.button}
                onClick={() =>
                  navigate(`/patient/book-appointment/${dentist.id}`)
                }
              >
                Reservar cita
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FindDentistPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "24px",
    background: COLORS.background,
    minHeight: "100vh",
  },

  title: {
    color: COLORS.primary,
    marginBottom: "6px",
  },

  subtitle: {
    color: COLORS.muted,
    marginBottom: "20px",
  },

  filters: {
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: `1px solid ${COLORS.border}`,
    outline: "none",
    flex: 1,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
    gap: "16px",
  },

  card: {
    background: COLORS.white,
    padding: "18px",
    borderRadius: "12px",
    border: `1px solid ${COLORS.border}`,
  },

  name: {
    marginTop: 0,
    color: COLORS.primary,
  },

  text: {
    color: COLORS.text,
    fontSize: "14px",
    marginBottom: "6px",
  },

  textMuted: {
    color: COLORS.muted,
    fontSize: "13px",
  },

  separator: {
    margin: "12px 0",
    border: `0.5px solid ${COLORS.border}`,
  },

  sectionTitle: {
    color: COLORS.primaryDark,
    marginBottom: "8px",
  },

  scheduleBlock: {
    marginBottom: "10px",
  },

  day: {
    color: COLORS.primary,
    display: "block",
    marginBottom: "4px",
  },

  slot: {
    fontSize: "13px",
    color: COLORS.text,
    marginLeft: "8px",
  },

  button: {
    width: "100%",
    marginTop: "14px",
    padding: "10px",
    background: COLORS.primary,
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 500,
  },
};
