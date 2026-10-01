import { useState } from "react";

interface Props {
  onSend: (message: string) => void;
  loading: boolean;
}

const ChatInput = ({ onSend, loading }: Props) => {

  const [message, setMessage] = useState("");

  const handleSend = () => {

    if (!message.trim() || loading) return;

    onSend(message);

    setMessage("");
  };

   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.wrapper}>
      <input
        type="text"
        placeholder="Escribe tu mensaje..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        style={styles.input}
        disabled={loading}
      />

      <button
        onClick={handleSend}
        disabled={loading || !message.trim()}
        style={{
          ...styles.sendBtn,
          opacity: loading || !message.trim() ? 0.5 : 1,
          cursor: loading || !message.trim() ? "not-allowed" : "pointer",
        }}
        aria-label="Enviar mensaje"
      >
        {loading ? (
          <span style={styles.dots}>•••</span>
        ) : (
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2 11 13" />
            <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
          </svg>
        )}
      </button>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display: "flex",
    gap: "8px",
    padding: "12px",
    borderTop: "1px solid #F2DDE5",
    background: "#FFFFFF",
  },

  input: {
    flex: 1,
    padding: "11px 14px",
    borderRadius: "999px",
    border: "1px solid #E6D6DA",
    fontSize: "13.5px",
    outline: "none",
    background: "#FFF7FA",
  },

  sendBtn: {
    width: "40px",
    height: "40px",
    minWidth: "40px",
    borderRadius: "50%",
    border: "none",
    background: "#7B1E3A",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "opacity .15s ease",
  },

  dots: {
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "1px",
  },
};

export default ChatInput;