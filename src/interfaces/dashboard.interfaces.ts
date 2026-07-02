export interface DashboardStats {
  totalUsers: number;
  totalDentists: number;
  totalAppointments: number;
  totalRevenue: number;
}

export interface RecentAppointment {
  id: number;
  patientName: string;
  dentistName: string;
  date: string;
  status: string;
}