import type { ChatMessage as Message } from "../../interfaces/chatbot.interfaces";
import { IconChat } from "../icons/Icons";

interface Props {
  message: Message;
}

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("es-BO", {
    hour: "2-digit",
    minute: "2-digit",
  });

const ChatMessage = ({ message }: Props) => {

  const isBot = message.sender === "bot";

  return (
    <div
      style={{
         ...styles.row,
        justifyContent: isBot ? "flex-start" : "flex-end",
        marginBottom: "10px",
      }}
    >
      {isBot && (
        <div style={styles.avatar}>
          <IconChat size={14} color="#FFFFFF" />
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", maxWidth: "78%" }}>
        <div
          style={{
            ...styles.bubble,
            ...(isBot ? styles.bubbleBot : styles.bubbleUser),
          }}
        >
          {message.text}
        </div>
        <span
          style={{
            ...styles.time,
            alignSelf: isBot ? "flex-start" : "flex-end",
          }}
        >
          {formatTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  row: {
    display: "flex",
    alignItems: "flex-end",
    gap: "8px",
    marginBottom: "14px",
  },

  avatar: {
    width: "26px",
    height: "26px",
    minWidth: "26px",
    borderRadius: "50%",
    background: "#7B1E3A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  bubble: {
    padding: "11px 14px",
    borderRadius: "16px",
    fontSize: "13.5px",
    lineHeight: 1.5,
    whiteSpace: "pre-line",
  },

  bubbleBot: {
    background: "#FFFFFF",
    color: "#333",
    border: "1px solid #F2DDE5",
    borderBottomLeftRadius: "4px",
  },

  bubbleUser: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    borderBottomRightRadius: "4px",
  },

  time: {
    fontSize: "10.5px",
    color: "#B98498",
    marginTop: "4px",
    padding: "0 4px",
  },
};

export default ChatMessage;
