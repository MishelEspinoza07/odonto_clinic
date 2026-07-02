

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  createdAt: string;
}

export interface SendMessageRequest {
  message: string;
}

export interface SendMessageResponse {
  reply: string;
}