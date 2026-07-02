import type { ChatMessage as Message } from "../../interfaces/chatbot.interfaces";

interface Props {
  message: Message;
}

const ChatMessage = ({ message }: Props) => {

  const isBot = message.sender === "bot";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isBot ? "flex-start" : "flex-end",
        marginBottom: "10px",
      }}
    >
      <div
        style={{
          backgroundColor: isBot ? "#f3f4f6" : "#7c3aed",
          color: isBot ? "#111827" : "#ffffff",
          padding: "10px 14px",
          borderRadius: "14px",
          maxWidth: "80%",
          fontSize: "14px",
        }}
      >
        {message.text}
      </div>
    </div>
  );
};

export default ChatMessage;