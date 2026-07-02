// import apiClient from "./apiClient";
import {
  type SendMessageRequest,
  type SendMessageResponse,
} from "../interfaces/chatbot.interfaces";

export const sendChatMessage = async (
  data: SendMessageRequest
): Promise<SendMessageResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const message = data.message.toLowerCase();

      let response = "No entendí tu consulta.";

      // Citas
      if (
        message.includes("cita") ||
        message.includes("agendar") 
      || message.includes("horario")
       || message.includes("horarios")
      ) {
        response =
          "Tu próxima cita es el martes a las 15:00.";
          "Hay disponible el 9/07 con la doctora Luciana. Horario disponible 10:00am - 17:00pm.";
          
      }

      // Historial
      else if (
        message.includes("historial") ||
        message.includes("tratamientos")
      ) {
        response =
          "Tu historial médico contiene 3 tratamientos recientes.";
      }

      // Pagos
      else if (
        message.includes("pago") ||
        message.includes("factura")
      ) {
        response =
          "No tienes pagos pendientes actualmente.";
      } 

      // Tratamientos dentales
      else if (
        message.includes("tratamiento") ||
        message.includes("tratamientos") ||
        message.includes("qué me puedo hacer") ||
        message.includes("que me puedo hacer") ||
        message.includes("recomiendas")
      ) {
        const tratamientos = [
          "Para tratamientos dentales, agenda una cita para un mejor asesoramiento."
        ]; 

        response =
          tratamientos[
            Math.floor(
              Math.random() * tratamientos.length
            )
          ];
      }

      resolve({
        reply: response,
      });
    }, 1000);
  });

  /**
   * 🔥 FUTURO BACKEND REAL
   *
   * const response = await apiClient.post(
   *   "/chatbot/message",
   *   data
   * );
   *
   * return response.data;
   */
};