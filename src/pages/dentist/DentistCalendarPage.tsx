import { useEffect, useState } from "react";
import { getDentistCalendar } from "../../services/appointment.service";

const DentistCalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(
    new Date(2026, 5, 1)
  );

  const [appointments, setAppointments] = useState<any[]>([]);

  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, "0");
  const monthNumber = currentDate.getMonth();

  const monthKey = `${year}-${month}`;

  const daysInMonth = new Date(
    year,
    monthNumber + 1,
    0
  ).getDate();

  useEffect(() => {
    loadCalendar();
  }, [currentDate]);

  const loadCalendar = async () => {
    try {
      const data = await getDentistCalendar(monthKey);
      setAppointments(data);
    } catch (error) {
      console.error("Error cargando calendario", error);
    }
  };

  const appointmentsByDate = appointments.reduce(
    (acc: Record<string, any[]>, appointment) => {
      const date = appointment.start?.split("T")[0];

      if (!acc[date]) {
        acc[date] = [];
      }

      acc[date].push(appointment);

      return acc;
    },
    {}
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "#22c55e";

      case "CANCELLED":
        return "#ef4444";

      case "PENDING":
      default:
        return "#f5970b";
    }
  };

  const changeMonth = (offset: number) => {
    setCurrentDate(
      new Date(year, monthNumber + offset, 1)
    );
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}

      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Calendario de Citas
          </h1>

          <p style={styles.subtitle}>
            Consulta y administra las citas
            programadas para cada día.
          </p>
        </div>

        <div style={styles.nav}>
          <button
            style={styles.navButton}
            onClick={() => changeMonth(-1)}
          >
            Anterior
          </button>

          <h2 style={styles.month}>
            {currentDate.toLocaleString("es-ES", {
              month: "long",
              year: "numeric",
            })}
          </h2>

          <button
            style={styles.navButton}
            onClick={() => changeMonth(1)}
          >
            Siguiente
          </button>
        </div>
      </div>

      {/* CALENDARIO */}

      <div style={styles.grid}>
        {Array.from(
          { length: daysInMonth },
          (_, i) => i + 1
        ).map((day) => {
          const dateKey = `${year}-${month}-${String(
            day
          ).padStart(2, "0")}`;

          const dayAppointments =
            appointmentsByDate[dateKey] || [];

          return (
            <div
              key={day}
              style={styles.dayBox}
            >
              <div style={styles.dayNumber}>
                {day}
              </div>

              {dayAppointments.map((app: any) => (
                <div
                  key={app.id}
                  style={{
                    ...styles.appointment,
                    borderLeft: `5px solid ${getStatusColor(
                      app.status
                    )}`,
                  }}
                >
                  <div style={styles.patientName}>
                    {app.patientName}
                  </div>

                  <div style={styles.time}>
                    {app.time}
                  </div>

                  <div style={styles.status}>
                    {app.status}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DentistCalendarPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "#FFF7FA",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  },

  header: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "20px",
    padding: "28px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    boxShadow: "0 12px 28px rgba(0,0,0,.08)",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "30px",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "8px",
    color: "#666",
    fontSize: "15px",
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  month: {
    margin: 0,
    minWidth: "220px",
    textAlign: "center",
    color: "#7B1E3A",
    textTransform: "capitalize",
    fontSize: "22px",
    fontWeight: 700,
  },

  navButton: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "12px",
    padding: "12px 18px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 600,
    boxShadow: "0 6px 16px rgba(123,30,58,.20)",
    transition: "0.25s",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(130px,1fr))",
    gap: "16px",
  },

  dayBox: {
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "16px",
    minHeight: "60px",
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    boxShadow: "0 6px 18px rgba(0,0,0,.05)",
  },

  dayNumber: {
    color: "#7B1E3A",
    fontWeight: 700,
    fontSize: "20px",
    paddingBottom: "8px",
    borderBottom: "1px solid #F2DDE5",
  },

  appointment: {
    background: "#FFF7FA",
    borderRadius: "10px",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  patientName: {
    color: "#7B1E3A",
    fontWeight: 600,
    fontSize: "13px",
  },

  time: {
    color: "#444",
    fontSize: "12px",
    fontWeight: 500,
  },

  status: {
    color: "#777",
    fontSize: "11px",
    fontWeight: 600,
    textTransform: "capitalize",
  },
};