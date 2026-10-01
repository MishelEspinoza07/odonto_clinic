import { useState } from "react";
import ChatbotWindow from "./ChatbotWindow";
import {IconChat} from "../icons/Icons"

const FloatingChatButton = () => {

  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <ChatbotWindow
          onClose={() => setOpen(false)}/>)}

       {!open && (
        <button
          onClick={() => setOpen(true)}
          style={styles.button}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.06)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
          aria-label="Abrir asistente virtual"
        >
          <IconChat size={26} color="#FFFFFF" />
          <span style={styles.pulse} />
        </button>
      )}
    </>
  );
};

const styles: Record<string, React.CSSProperties> = {
  button: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "62px",
    height: "62px",
    borderRadius: "50%",
    border: "none",
    background: "linear-gradient(135deg, #7B1E3A 0%, #5A1028 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 10px 26px rgba(123,30,58,.4)",
    transition: "transform .18s ease",
    zIndex: 999,
  },

  pulse: {
    position: "absolute",
    top: "6px",
    right: "6px",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#3FC97A",
    border: "2px solid #FFFFFF",
  },
};

export default FloatingChatButton;
