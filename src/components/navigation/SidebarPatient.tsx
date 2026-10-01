import { useNavigate, useLocation } from "react-router-dom";
import {
  IconDashboard,
  IconSearch,
  IconCalendar,
  IconDocument,
  IconProfile,
  IconEdit,
  IconTooth,
  IconPrescription,
} from "../icons/Icons";

const SidebarPatient = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const mainMenu = [
    { label: "Dashboard", icon: IconDashboard, path: "/patient/dashboard" },
    { label: "Buscar dentista", icon: IconSearch, path: "/patient/find-dentist" },
    { label: "Mis citas", icon: IconCalendar, path: "/patient/appointments" },
    { label: "Historial médico", icon: IconDocument, path: "/patient/medical-records" },
    { label: "Mis recetas", icon: IconPrescription, path: "/patient/prescriptions" },
  ];

  const profileMenu = [
    { label: "Perfil", icon: IconProfile, path: "/patient/profile" },
  // { label: "Editar perfil", icon: IconEdit, path: "/patient/profile/edit" },
  ];

  const renderItem = (item: (typeof mainMenu)[number]) => {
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
        <Icon size={20} color={active ? "#7B1E3A" : "#FFFFFF"} />
        <span>{item.label}</span>
      </button>
    );
  };

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
        <IconTooth size={28} color="#FFFFFF" />
        <span>Clínica Dental</span>
      </div>

      <nav style={styles.menu}>
        {mainMenu.map(renderItem)}

        <div style={styles.divider} />

        {profileMenu.map(renderItem)}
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

  divider: {
    height: "1px",
    background: "rgba(255,255,255,.2)",
    margin: "8px 6px",
  },
};

export default SidebarPatient;
