import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

import AdminStatsCard from "../../components/admin/AdminStatsCard";
import QuickAccessCard from "../../components/admin/QuickAccessCard";
import RecentAppointmentsTable from "../../components/admin/RecentAppointmentsTable";

import {
  IconUsers,
  IconTooth,
  IconPatient,
  IconCalendar,
  IconCard,
  IconPackage,
  IconLogout,
} from "../../components/icons/Icons";

import {
  getDashboardStats,
  getRecentAppointments,
} from "../../services/dashboard.service";

import type {
  DashboardStats,
  RecentAppointment,
} from "../../interfaces/dashboard.interfaces";

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [appointments, setAppointments] = useState<RecentAppointment[]>([]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const statsData = await getDashboardStats();
    const appointmentsData = await getRecentAppointments();

    setStats(statsData);
    setAppointments(appointmentsData);
  };

  const quickAccess = [
    { title: "Usuarios", icon: IconUsers, path: "/admin/users" },
    { title: "Dentistas", icon: IconTooth, path: "/admin/dentists" },
    { title: "Pacientes", icon: IconPatient, path: "/admin/patients" },
    { title: "Citas", icon: IconCalendar, path: "/admin/appointments" },
    { title: "Pagos", icon: IconCard, path: "/admin/payments" },
    { title: "Inventario", icon: IconPackage, path: "/admin/inventory" },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Panel Administrador</h1>

          <p style={styles.subtitle}>
            Gestiona toda la clínica desde un solo lugar
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={styles.logoutButton}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#5A1028";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "#7B1E3A";
          }}
        >
          <IconLogout size={16} color="#FFFFFF" />
          <span>Cerrar sesión</span>
        </button>
      </div>

      {stats && (
        <div style={styles.statsGrid}>
          <AdminStatsCard
            title="Usuarios"
            value={stats.totalUsers}
            icon={<IconUsers size={22} color="#7B1E3A" />}
          />

          <AdminStatsCard
            title="Dentistas"
            value={stats.totalDentists}
            icon={<IconTooth size={22} color="#7B1E3A" />}
          />

          <AdminStatsCard
            title="Citas hoy"
            value={stats.totalAppointments}
            icon={<IconCalendar size={22} color="#7B1E3A" />}
          />

          <AdminStatsCard
            title="Ingresos"
            value={`$${stats.totalRevenue}`}
            icon={<IconCard size={22} color="#7B1E3A" />}
          />
        </div>
      )}

      <div>
        <h2 style={styles.sectionTitle}>
          Accesos rápidos
        </h2>

        <div style={styles.quickGrid}>
          {quickAccess.map((item) => (
            <QuickAccessCard
              key={item.path}
              title={item.title}
              icon={
                <item.icon
                  size={22}
                  color="#7B1E3A"
                />
              }
              onClick={() => navigate(item.path)}
            />
          ))}
        </div>
      </div>

      <RecentAppointmentsTable
        appointments={appointments}
      />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "35px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#FFFFFF",
    padding: "28px 32px",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.10)",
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

  logoutButton: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    padding: "12px 22px",
    borderRadius: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontWeight: 600,
    fontSize: "14px",
    boxShadow: "0 8px 20px rgba(123,30,58,.25)",
    transition: "all .25s ease",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))",
    gap: "22px",
  },

  sectionTitle: {
    margin: 0,
    marginBottom: "18px",
    fontSize: "22px",
    fontWeight: 700,
    color: "#7B1E3A",
  },

  quickGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
    gap: "18px",
  },
};

export default AdminDashboardPage;