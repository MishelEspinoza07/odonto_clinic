import { useState } from "react";
import ChatbotWindow from "./ChatbotWindow";

const FloatingChatButton = () => {

  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <ChatbotWindow
          onClose={() => setOpen(false)}
        />
      )}

      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "65px",
          height: "65px",
          borderRadius: "50%",
          border: "none",
          backgroundColor: "#7c3aed",
          color: "white",
          fontSize: "28px",
          cursor: "pointer",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          zIndex: 999,
        }}
      >
        🤖
      </button>
    </>
  );
};

export default FloatingChatButton;