import type {
  DashboardStats,
  RecentAppointment,
} from "../interfaces/dashboard.interfaces";

/*
|--------------------------------------------------------------------------
| MOCK ESTADÍSTICAS
|--------------------------------------------------------------------------
*/

export const getDashboardStats =
  async (): Promise<DashboardStats> => {
    return {
      totalUsers: 245,
      totalDentists: 12,
      totalAppointments: 38,
      totalRevenue: 12500,
    };
  };

/*
|--------------------------------------------------------------------------
| MOCK CITAS RECIENTES
|--------------------------------------------------------------------------
*/

export const getRecentAppointments =
  async (): Promise<RecentAppointment[]> => {
    return [
      {
        id: 1,
        patientName: "Juan Pérez",
        dentistName: "Dra. Ana",
        date: "2026-05-25 10:00",
        status: "CONFIRMED",
      },

      {
        id: 2,
        patientName: "María López",
        dentistName: "Dr. Carlos",
        date: "2026-05-25 12:00",
        status: "PENDING",
      },

      {
        id: 3,
        patientName: "Pedro Gómez",
        dentistName: "Dra. Sofía",
        date: "2026-05-25 15:00",
        status: "COMPLETED",
      },
    ];
  };