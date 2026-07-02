import type { AdminUser } from "../../interfaces/adminUsers.interfaces";

interface Props {
  users: AdminUser[];
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

const UserTable = ({ users, onDelete, onToggle }: Props) => {
  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "#7B1E3A";
      case "dentist":
        return "#A63A6B";
      case "patient":
        return "#5A1028";
      default:
        return "#6b7280";
    }
  };

  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Nombre</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Rol</th>
            <th style={styles.th}>Estado</th>
            <th style={styles.th}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} style={styles.empty}>
                No hay usuarios registrados
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td style={styles.td}>{user.name}</td>
                <td style={styles.td}>{user.email}</td>

                <td style={styles.td}>
                  <span
                    style={{
                      ...styles.roleBadge,
                      backgroundColor: getRoleColor(user.role),
                    }}
                  >
                    {user.role.toUpperCase()}
                  </span>
                </td>

                <td style={styles.td}>
                  <span
                    style={{
                      ...styles.status,
                      color: user.active ? "#166534" : "#991b1b",
                    }}
                  >
                    {user.active ? "Activo" : "Bloqueado"}
                  </span>
                </td>

                <td style={styles.td}>
                  <div style={styles.actions}>
                    <button
                      style={styles.toggleBtn}
                      onClick={() => onToggle(user.id)}
                    >
                      {user.active ? "Bloquear" : "Activar"}
                    </button>

                    <button
                      style={styles.deleteBtn}
                      onClick={() => onDelete(user.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    width: "100%",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#ffffff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(123, 30, 58, 0.08)",
  },

  th: {
    background: "#7B1E3A",
    color: "#ffffff",
    padding: "16px 14px",
    textAlign: "left",
    fontWeight: 600,
  },

  td: {
    padding: "16px 14px",
    borderBottom: "1px solid #f3e8f0",
  },

  roleBadge: {
    color: "#ffffff",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 600,
  },

  status: {
    fontWeight: 600,
    padding: "4px 10px",
    borderRadius: "6px",
  },

  actions: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },

  toggleBtn: {
    background: "#f3e8f0",
    color: "#7B1E3A",
    border: "1px solid #e5d7df",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
  },

  deleteBtn: {
    background: "#991b1b",
    color: "#ffffff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
  },

  empty: {
    textAlign: "center",
    padding: "40px",
    color: "#6b7280",
    fontSize: "16px",
  },
};

export default UserTable;