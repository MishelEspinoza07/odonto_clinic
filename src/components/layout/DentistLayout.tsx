import { Outlet, useNavigate, useLocation } from "react-router-dom";
import SidebarDentist from "../navigation/SidebarDentist";

const DentistLayout = () => {
  return (
    <div style={styles.container}>
      <SidebarDentist />

      <main style={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #fdf7f9 0%, #f8eef2 50%, #f3e4ea 100%)",
  },

  content: {
    flex: 1,
    padding: "35px",
    overflowY: "auto",
    background: "transparent",
  },
};


export default DentistLayout;