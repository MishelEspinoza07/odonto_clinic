import type { Dentist } from "../../interfaces/dentist.interfaces";

interface Props {
  dentists: Dentist[];

  onDelete: (id: number) => void;
}

const DentistTable = ({
  dentists,
  onDelete,
}: Props) => {
  return (
    <div style={styles.card}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Especialidad</th>
            <th>Teléfono</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {dentists.map((d) => (
            <tr key={d.id}>
              <td>{d.name}</td>

              <td>{d.email}</td>

              <td>{d.specialty}</td>

              <td>{d.phone}</td>

              <td>
                {d.available
                  ? "🟢 Disponible"
                  : "🔴 No disponible"}
              </td>

              <td>
                <button
                  style={styles.deleteBtn}
                  onClick={() =>
                    onDelete(d.id)
                  }
                >
                  Eliminar
                </button>
              </td>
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
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid var(--secondary)",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  deleteBtn: {
    background: "#b91c1c",
    color: "white",
    border: "none",
    padding: "8px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default DentistTable;