import { useNavigate, useLocation } from "react-router-dom";
import {
  IconDashboard,
  IconUsers,
  IconTooth,
  IconPatient,
  IconCalendar,
  IconCard,
  IconPackage,
  IconChart,
} from "../icons/Icons";

const SidebarAdmin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { label: "Dashboard", icon: IconDashboard, path: "/admin/dashboard" },
    { label: "Usuarios", icon: IconUsers, path: "/admin/users" },
    { label: "Dentistas", icon: IconTooth, path: "/admin/dentists" },
    { label: "Pacientes", icon: IconPatient, path: "/admin/patients" },
    { label: "Citas", icon: IconCalendar, path: "/admin/appointments" },
    { label: "Pagos", icon: IconCard, path: "/admin/payments" },
    { label: "Inventario", icon: IconPackage, path: "/admin/inventory" },
    { label: "Reportes", icon: IconChart, path: "/admin/reports" },
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
        <IconTooth size={28} color="#FFFFFF" />
        <span>Dental Admin</span>
      </div>

      <nav style={styles.menu}>
        {menu.map((item) => {
          const active = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                ...styles.menuItem,
                ...(active ? styles.activeItem : {}),
              }}
            >
              <Icon
                size={20}
                color={active ? "#7B1E3A" : "#FFFFFF"}
              />

              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: "270px",
    minHeight: "100vh",
    background: "#7B1E3A",
    display: "flex",
    flexDirection: "column",
    padding: "30px 18px",
    boxSizing: "border-box",
    boxShadow: "5px 0 20px rgba(0,0,0,.15)",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    color: "#FFFFFF",
    fontSize: "22px",
    fontWeight: 700,
    marginBottom: "40px",
    paddingBottom: "20px",
    borderBottom: "1px solid rgba(255,255,255,.2)",
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  menuItem: {
    border: "none",
    background: "transparent",
    color: "#FFFFFF",
    padding: "14px 18px",
    borderRadius: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "14px",
    fontSize: "15px",
    fontWeight: 500,
    width: "100%",
    textAlign: "left",
    transition: "all .25s ease",
  },

  activeItem: {
    background: "#FFFFFF",
    color: "#7B1E3A",
    fontWeight: 700,
    boxShadow: "0 8px 20px rgba(0,0,0,.12)",
  },
};

export default SidebarAdmin;