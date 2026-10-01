import type {
  RecentAppointment,
} from "../../interfaces/dashboard.interfaces";
import { IconCalendar } from "../icons/Icons";

interface Props {
  appointments: RecentAppointment[];
}

const RecentAppointmentsTable = ({
  appointments,
}: Props) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>
         <IconCalendar size={22} color="#7B1E3A" />
         Últimas citas
      </h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Paciente</th>
            <th>Dentista</th>
            <th>Fecha</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((a) => (
            <tr key={a.id}>
              <td>{a.patientName}</td>
              <td>{a.dentistName}</td>
              <td>{a.date}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "white",
    borderRadius: "12px",
    padding: "20px",
    border: "1px solid var(--secondary)",
  },

  title: {
    marginTop: 0,
    color: "var(--primary)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};

export default RecentAppointmentsTable;