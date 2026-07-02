// src/services/notification.service.ts

import type { Notification } from "../interfaces/notification.interface";

let notificationsMock: Notification[] = [
  {
    id: "1",
    userId: "123",
    title: "Cita confirmada",
    message: "Tu cita fue confirmada para mañana a las 10:00",
    type: "appointment",
    isRead: false,
    createdAt: new Date().toISOString()
  },
  {
    id: "2",
    userId: "123",
    title: "Pago recibido",
    message: "Tu pago fue procesado correctamente",
    type: "payment",
    isRead: true,
    createdAt: new Date().toISOString()
  }
];

// 📌 Obtener notificaciones
export const getNotificationsByUser = async (
  userId: string
): Promise<Notification[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        notificationsMock.filter((n) => n.userId === userId)
      );
    }, 500);
  });
};

// 📌 Marcar como leída
export const markNotificationAsRead = async (id: string): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      notificationsMock = notificationsMock.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      );
      resolve();
    }, 300);
  });
};

// 📌 Marcar todas como leídas
export const markAllAsRead = async (userId: string): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      notificationsMock = notificationsMock.map((n) =>
        n.userId === userId ? { ...n, isRead: true } : n
      );
      resolve();
    }, 300);
  });
};