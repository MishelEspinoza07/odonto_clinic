import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { useChatbot } from "../../hooks/useChatbot";

interface Props {
  onClose: () => void;
}

const ChatbotWindow = ({ onClose }: Props) => {

  const {
    messages,
    loading,
    sendMessage,
  } = useChatbot();

  return (
    <div
      style={{
        position: "fixed",
        bottom: "90px",
        right: "20px",
        width: "350px",
        height: "500px",
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        zIndex: 999,
      }}
    >

      {/* HEADER */}
      <div
        style={{
          backgroundColor: "#7c3aed",
          color: "white",
          padding: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          🤖 Asistente IA Dental
        </div>

        <button
          onClick={onClose}
          style={{
            background: "transparent",
            border: "none",
            color: "white",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          ✖
        </button>
      </div>

      {/* BODY */}
      <div
        style={{
          flex: 1,
          padding: "15px",
          overflowY: "auto",
          backgroundColor: "#fafafa",
        }}
      >
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg}
          />
        ))}
      </div>

      {/* INPUT */}
      <ChatInput
        onSend={sendMessage}
        loading={loading}
      />
    </div>
  );
};

export default ChatbotWindow;