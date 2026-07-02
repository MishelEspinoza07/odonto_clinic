// src/interfaces/notification.interface.ts

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "appointment" | "payment" | "medical";
  isRead: boolean;
  createdAt: string;
}