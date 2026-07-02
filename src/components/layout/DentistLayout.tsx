import { Outlet, useNavigate, useLocation } from "react-router-dom";

const DentistLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { label: "Dashboard", path: "/dentist/dashboard" },
    { label: "Citas", path: "/dentist/appointments" },
    { label: "Calendario", path: "/dentist/calendar" },
    { label: "Perfil", path: "/dentist/profile" },
    { label: "Editar Perfil", path: "/dentist/profile/edit" },
    { label: "Materiales", path: "/dentist/materials" },
    { label: "Horario", path: "/dentist/schedule" },
    { label: "Historial Médico", path: "/dentist/medical-records" },
  ];

  return (
    <div style={styles.container}>
      
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>Dentista</h2>

        <nav style={styles.menu}>
          {menu.map((item) => {
            const active = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  ...styles.button,
                  background: active
                    ? "var(--white)"
                    : "transparent",
                  color: active
                    ? "var(--primary)"
                    : "rgba(255,255,255,0.85)",
                  fontWeight: active ? 600 : 500,
                }}
              >
                <span
                  style={{
                    ...styles.activeBar,
                    background: active
                      ? "var(--primary-light)"
                      : "transparent",
                  }}
                />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN */}
      <div style={styles.main}>
        <header style={styles.header}>
          Panel Odontológico
        </header>

        <main style={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    height: "100vh",
    background: "var(--background)",
  },

  sidebar: {
    width: "260px",
    background: "var(--primary)",
    padding: "20px 16px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  logo: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 700,
    color: "var(--white)",
    paddingBottom: "10px",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  button: {
    position: "relative",
    border: "none",
    padding: "10px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "14px",
    transition: "0.2s ease",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  activeBar: {
    width: "4px",
    height: "100%",
    borderRadius: "4px",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    padding: "16px 20px",
    background: "var(--white)",
    borderBottom: "1px solid var(--secondary)",
    fontWeight: 600,
    color: "var(--primary)",
  },

  content: {
    padding: "24px",
  },
};

export default DentistLayout;