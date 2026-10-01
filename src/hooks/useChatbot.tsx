import { useState } from "react";
import type { ChatMessage } from "../interfaces/chatbot.interfaces";
import { sendChatMessage } from "../services/chatbot.service";

export const useChatbot = () => {

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: crypto.randomUUID(),
      sender: "bot",
      text: "Hola, Soy tu asistente dental IA. ¿Cómo puedo ayudarte?",
      createdAt: new Date().toISOString(),
    },
  ]);

  const [loading, setLoading] = useState(false);

  const sendMessage = async (text: string) => {

    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      sender: "user",
      text,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {

      const response = await sendChatMessage({
        message: text,
      });

      const botMessage: ChatMessage = {
        id: crypto.randomUUID(),
        sender: "bot",
        text: response.reply,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error: any) {

      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        sender: "bot",
        text:
          error?.response?.data?.reply ||
          "Tuve un problema para responder. Intenta de nuevo en un momento.",
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, errorMessage]);

    } finally {
      setLoading(false);
    }
  };

  return {
    messages,
    loading,
    sendMessage,
  };
};