import type {
  UserRole,
} from "../../interfaces/adminUsers.interfaces";

interface Props {
  search: string;

  role: UserRole | "all";

  onSearchChange: (
    value: string
  ) => void;

  onRoleChange: (
    value: UserRole | "all"
  ) => void;
}

const UserFilters = ({
  search,
  role,
  onSearchChange,
  onRoleChange,
}: Props) => {
  return (
    <div style={styles.container}>

      <input
        type="text"
        placeholder="Buscar usuario..."
        value={search}
        onChange={(e) =>
          onSearchChange(e.target.value)
        }
        style={styles.input}
      />

      <select
        value={role}
        onChange={(e) =>
          onRoleChange(
            e.target.value as
              | UserRole
              | "all"
          )
        }
        style={styles.select}
      >
        <option value="all">
          Todos
        </option>

        <option value="admin">
          Admin
        </option>

        <option value="dentist">
          Dentista
        </option>

        <option value="patient">
          Paciente
        </option>
      </select>

    </div>
  );
};

const styles: Record<
  string,
  React.CSSProperties
> = {
  container: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border:
      "1px solid var(--secondary)",
  },

  select: {
    padding: "10px",
    borderRadius: "8px",
    border:
      "1px solid var(--secondary)",
  },
};

export default UserFilters;