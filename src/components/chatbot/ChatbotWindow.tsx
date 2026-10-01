import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { useChatbot } from "../../hooks/useChatbot";
import { IconChat } from "../icons/Icons";

interface Props {
  onClose: () => void;
}

const SUGGESTIONS = [
  "¿Qué odontólogos están disponibles?",
  "¿Cuáles son mis próximas citas?",
  "¿Tengo pagos pendientes?",
  "¿Cómo reservo una cita?",
];

const ChatbotWindow = ({ onClose }: Props) => {

  const {
    messages,
    loading,
    sendMessage,
  } = useChatbot();
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  
  return (
    <div style={styles.window}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.headerInfo}>
          <div style={styles.headerAvatar}>
            <IconChat size={18} color="#7B1E3A" />
          </div>
          <div>
            <p style={styles.headerTitle}>Asistente Clínica Dental</p>
            <p style={styles.headerStatus}>
              <span style={styles.statusDot} /> En línea
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          style={styles.closeBtn}
          aria-label="Cerrar chat"
        >
          ✕
        </button>
      </div>

      {/* BODY */}
      <div style={styles.body} ref={bodyRef}>
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {loading && (
          <div style={styles.typingRow}>
            <span style={styles.typingDot} />
            <span style={{ ...styles.typingDot, animationDelay: ".15s" }} />
            <span style={{ ...styles.typingDot, animationDelay: ".3s" }} />
          </div>
        )}
      </div>

      {/* SUGERENCIAS RÁPIDAS */}
      {messages.length <= 1 && (
        <div style={styles.suggestions}>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              style={styles.suggestionChip}
              onClick={() => sendMessage(s)}
              disabled={loading}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* INPUT */}
      <ChatInput onSend={sendMessage} loading={loading} />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  window: {
    position: "fixed",
    bottom: "100px",
    right: "24px",
    width: "370px",
    height: "560px",
    maxHeight: "75vh",
    background: "#FFF7FA",
    borderRadius: "22px",
    boxShadow: "0 25px 60px rgba(90,16,40,.28)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: 999,
    border: "1px solid #F2DDE5",
  },

  header: {
    background: "linear-gradient(135deg, #7B1E3A 0%, #5A1028 100%)",
    color: "#FFFFFF",
    padding: "16px 18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerInfo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  headerAvatar: {
    width: "34px",
    height: "34px",
    minWidth: "34px",
    borderRadius: "50%",
    background: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    margin: 0,
    fontSize: "14px",
    fontWeight: 700,
  },

  headerStatus: {
    margin: "2px 0 0",
    fontSize: "11.5px",
    color: "rgba(255,255,255,.85)",
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },

  statusDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#3FC97A",
    display: "inline-block",
  },

  closeBtn: {
    background: "rgba(255,255,255,.15)",
    border: "none",
    color: "#FFFFFF",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "13px",
  },

  body: {
    flex: 1,
    padding: "16px",
    overflowY: "auto",
  },

  typingRow: {
    display: "flex",
    gap: "4px",
    padding: "10px 14px",
    background: "#FFFFFF",
    border: "1px solid #F2DDE5",
    borderRadius: "16px",
    width: "fit-content",
  },

  typingDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#B98498",
    animation: "chatbotTyping 1s infinite ease-in-out",
  },

  suggestions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    padding: "0 14px 12px",
  },

  suggestionChip: {
    background: "#FFFFFF",
    color: "#7B1E3A",
    border: "1px solid #E7C3D0",
    borderRadius: "999px",
    padding: "7px 12px",
    fontSize: "11.5px",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default ChatbotWindow;