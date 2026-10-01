import API from "../api";
import type {
  DashboardStats,
  RecentAppointment,
} from "../interfaces/dashboard.interfaces";

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const res = await API.get("/dashboard/stats");
  return res.data;
};

export const getRecentAppointments = async (): Promise<RecentAppointment[]> => {
  const res = await API.get("/dashboard/recent-appointments");
  return res.data;
};