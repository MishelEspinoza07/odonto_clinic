import { useState } from "react";

interface Props {
  onSend: (message: string) => void;
  loading: boolean;
}

const ChatInput = ({ onSend, loading }: Props) => {

  const [message, setMessage] = useState("");

  const handleSend = () => {

    if (!message.trim()) return;

    onSend(message);

    setMessage("");
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        padding: "10px",
        borderTop: "1px solid #e5e7eb",
      }}
    >
      <input
        type="text"
        placeholder="Escribe un mensaje..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
        }}
      />

      <button
        onClick={handleSend}
        disabled={loading}
        style={{
          backgroundColor: "#7c3aed",
          color: "white",
          border: "none",
          padding: "10px 14px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {loading ? "..." : "Enviar"}
      </button>
    </div>
  );
};

export default ChatInput;