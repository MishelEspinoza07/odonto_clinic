
import API from "../api";
import type {
  Payment,
  CreatePaymentDTO,
} from "../interfaces/payment.interfaces";

/*
|--------------------------------------------------------------------------
| CREAR PAGO (paciente)
|--------------------------------------------------------------------------
*/

export const processPayment = async (
  data: CreatePaymentDTO
): Promise<Payment> => {
  const res = await API.post("/payments", {
    appointmentId: data.appointmentId,
    amount: data.amount,
    paymentMethod: data.paymentMethod,
  });
  return res.data;
};

/*
|--------------------------------------------------------------------------
| MIS PAGOS (paciente)
|--------------------------------------------------------------------------
*/

export const getMyPayments = async (): Promise<Payment[]> => {
  const res = await API.get("/payments/my");
  return res.data;
};

/*
|--------------------------------------------------------------------------
| TODOS LOS PAGOS (admin)
|--------------------------------------------------------------------------
*/

export const getPayments = async (): Promise<Payment[]> => {
  const res = await API.get("/payments");
  return res.data;
};

/*
|--------------------------------------------------------------------------
| CONFIRMAR / RECHAZAR / ELIMINAR (admin)
|--------------------------------------------------------------------------
*/

export const confirmPayment = async (
  id: number
): Promise<Payment> => {
  const res = await API.put(`/payments/${id}/confirm`);
  return res.data;
};

export const rejectPayment = async (
  id: number
): Promise<Payment> => {
  const res = await API.put(`/payments/${id}/reject`);
  return res.data;
};

export const deletePayment = async (
  id: number
): Promise<boolean> => {
  await API.delete(`/payments/${id}`);
  return true;
};


