export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED";

export interface Payment {
  id: number;

  patientId: number;

  patientName: string;

  amount: number;

  method: string;

  date: string;

  appointmentId?: number;

  status: PaymentStatus;
}

export interface CreatePaymentDTO {
  patientId: number;

  patientName: string;

  amount: number;

  method: string;

  appointmentId?: number;
}