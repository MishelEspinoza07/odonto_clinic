import { Outlet, useNavigate, useLocation } from "react-router-dom";

const PatientLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate("/login");
  };

  const isActive = (path: string) =>
    location.pathname === path;

  return (
    <div style={styles.container}>
      {/* ================= SIDEBAR ================= */}

      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>Clínica Dental</h2>

        <nav style={styles.nav}>
          {[
            {
              label: "Dashboard",
              path: "/patient/dashboard",
            },
            {
              label: "Buscar dentista",
              path: "/patient/find-dentist",
            },
            {
              label: "Mis citas",
              path: "/patient/appointments",
            },
            {
              label: "Historial médico",
              path: "/patient/medical-records",
            },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                ...styles.navBtn,
                ...(isActive(item.path)
                  ? styles.navBtnActive
                  : {}),
              }}
              onMouseOver={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.background =
                    "rgba(255,255,255,0.08)";
                }
              }}
              onMouseOut={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.background =
                    "transparent";
                }
              }}
            >
              {item.label}
            </button>
          ))}

          <div style={styles.divider} />

          {/* PERFIL */}

          {[
            {
              label: "Perfil",
              path: "/patient/profile",
            },
            {
              label: "Editar perfil",
              path: "/patient/profile/edit",
            },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                ...styles.navBtn,
                ...(isActive(item.path)
                  ? styles.navBtnActive
                  : {}),
              }}
              onMouseOver={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.background =
                    "rgba(255,255,255,0.08)";
                }
              }}
              onMouseOut={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.background =
                    "transparent";
                }
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* ================= MAIN ================= */}

      <div style={styles.main}>
        {/* HEADER */}

        <header style={styles.header}>
          <h3 style={styles.headerTitle}>
            Panel del Paciente
          </h3>

          <button
            style={styles.logoutBtn}
            onClick={handleLogout}
            onMouseOver={(e) =>
              (e.currentTarget.style.background =
                "#5a0f1a")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background =
                "var(--primary)")
            }
          >
            Cerrar sesión
          </button>
        </header>

        {/* CONTENIDO */}

        <main style={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PatientLayout;

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    height: "100vh",
    background: "var(--background)",
    color: "var(--text)",
  },

  sidebar: {
    width: "250px",
    background: "var(--primary)",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    borderRight: "1px solid rgba(255,255,255,0.1)",
  },

  logo: {
    marginBottom: "25px",
    fontWeight: 700,
    fontSize: "18px",
    letterSpacing: "0.5px",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  navBtn: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "white",
    padding: "10px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "14px",
    transition: "0.2s ease",
  },

  navBtnActive: {
    background: "white",
    color: "var(--primary)",
    fontWeight: 600,
  },

  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.2)",
    margin: "10px 0",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    height: "60px",
    background: "white",
    borderBottom: "1px solid var(--border)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },

  headerTitle: {
    margin: 0,
    fontSize: "15px",
    fontWeight: 600,
    color: "var(--primary)",
  },

  logoutBtn: {
    background: "var(--primary)",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    transition: "0.2s ease",
  },

  content: {
    flex: 1,
    padding: "20px",
    overflowY: "auto",
    background: "var(--background)",
  },
};