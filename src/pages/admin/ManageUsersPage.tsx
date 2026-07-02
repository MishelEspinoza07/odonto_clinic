import {
  useEffect,
  useState,
} from "react";

import UserFilters from "../../components/admin/UserFilters";
import UserTable from "../../components/admin/UserTable";

import {
  deleteUser,
  filterUsersByRole,
  getUsers,
  toggleUserStatus,
} from "../../services/adminUsers.service";

import type {
  AdminUser,
  UserRole,
} from "../../interfaces/adminUsers.interfaces";

const ManageUsersPage = () => {
  const [users, setUsers] =
    useState<AdminUser[]>([]);

  const [filteredUsers,
    setFilteredUsers] =
    useState<AdminUser[]>([]);

  const [search, setSearch] =
    useState("");

  const [role, setRole] =
    useState<UserRole | "all">("all");

  /*
  |--------------------------------------------------------------------------
  | LOAD USERS
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();

    setUsers(data);
    setFilteredUsers(data);
  };

  /*
  |--------------------------------------------------------------------------
  | FILTERS
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    let result =
      filterUsersByRole(
        users,
        role
      );

    if (search.trim()) {
      result = result.filter((u) =>
        u.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
      );
    }

    setFilteredUsers(result);

  }, [search, role, users]);

  /*
  |--------------------------------------------------------------------------
  | DELETE
  |--------------------------------------------------------------------------
  */

  const handleDelete =
    async (id: number) => {
      const confirmDelete =
        window.confirm(
          "¿Eliminar usuario?"
        );

      if (!confirmDelete) {
        return;
      }

      await deleteUser(id);

      loadUsers();
    };

  /*
  |--------------------------------------------------------------------------
  | TOGGLE STATUS
  |--------------------------------------------------------------------------
  */

  const handleToggle =
    async (id: number) => {
      await toggleUserStatus(id);

      loadUsers();
    };

  return (
    <div style={styles.container}>

      <div style={styles.header}>

        <div>
          <h1 style={styles.title}>
            Gestión de Usuarios
          </h1>

          <p style={styles.subtitle}>
            Administra los usuarios registrados en el sistema.
          </p>
        </div>

      </div>

      <UserFilters
        search={search}
        role={role}
        onSearchChange={setSearch}
        onRoleChange={setRole}
      />

      <UserTable
        users={filteredUsers}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />

    </div>
  );
};

const styles: Record<
  string,
  React.CSSProperties
> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  },

  header: {
    background: "#FFFFFF",
    borderRadius: "22px",
    padding: "28px 32px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow:
      "0 15px 35px rgba(123,30,58,.10)",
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
};

export default ManageUsersPage;