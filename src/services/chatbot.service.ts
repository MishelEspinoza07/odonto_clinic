import API from "../api";
import {
  type SendMessageRequest,
  type SendMessageResponse,
} from "../interfaces/chatbot.interfaces";

export const sendChatMessage = async (
  data: SendMessageRequest
): Promise<SendMessageResponse> => {
  const res = await API.post("/chatbot/message", data)
  return res.data;
};
  

      

    