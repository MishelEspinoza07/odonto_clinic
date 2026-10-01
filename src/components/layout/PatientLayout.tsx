import { Outlet } from "react-router-dom";
import SidebarPatient from "../navigation/SidebarPatient";
import FloatingChatButton from "../chatbot/FloatingChatButton";

const PatientLayout = () => {
  return (
    <div style={styles.container}>
      <SidebarPatient />

      <main style={styles.content}>
        <Outlet />
      </main>

      <FloatingChatButton/>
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

export default PatientLayout;
