import type {
  AdminUser,
  UserRole,
} from "../interfaces/adminUsers.interfaces";

const STORAGE_KEY = "users";

/*
|--------------------------------------------------------------------------
| OBTENER USUARIOS
|--------------------------------------------------------------------------
*/

export const getUsers =
  async (): Promise<AdminUser[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data =
          localStorage.getItem(STORAGE_KEY);

        const users = data
          ? JSON.parse(data)
          : [];

        const formattedUsers = users.map(
          (u: any) => ({
            ...u,
            active:
              u.active !== undefined
                ? u.active
                : true,

            createdAt:
              u.createdAt ||
              new Date().toISOString(),
          })
        );

        resolve(formattedUsers);
      }, 400);
    });
  };

/*
|--------------------------------------------------------------------------
| ELIMINAR USUARIO
|--------------------------------------------------------------------------
*/

export const deleteUser =
  async (id: number): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data =
          localStorage.getItem(STORAGE_KEY);

        const users = data
          ? JSON.parse(data)
          : [];

        const updated =
          users.filter(
            (u: AdminUser) => u.id !== id
          );

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(updated)
        );

        resolve();
      }, 300);
    });
  };

/*
|--------------------------------------------------------------------------
| CAMBIAR ESTADO
|--------------------------------------------------------------------------
*/

export const toggleUserStatus =
  async (
    id: number
  ): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data =
          localStorage.getItem(STORAGE_KEY);

        const users = data
          ? JSON.parse(data)
          : [];

        const updated = users.map(
          (u: AdminUser) => {
            if (u.id === id) {
              return {
                ...u,
                active: !u.active,
              };
            }

            return u;
          }
        );

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(updated)
        );

        resolve();
      }, 300);
    });
  };

/*
|--------------------------------------------------------------------------
| FILTRAR POR ROL
|--------------------------------------------------------------------------
*/

export const filterUsersByRole =
  (
    users: AdminUser[],
    role: UserRole | "all"
  ) => {
    if (role === "all") {
      return users;
    }

    return users.filter(
      (u) => u.role === role
    );
  };