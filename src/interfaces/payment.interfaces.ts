export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "CANCELLED";

export interface Payment {
  id: number;

  patient?: {
    id: number;
    user?: {
      id: number;
      name: string;
      email: string;
    };
  };

  appointment?: {
    id: number;
    date: string;
    time: string;
  };


  amount: number;
  paymentMethod: string;
  status: PaymentStatus;
  createdAt?: string;
}

export interface CreatePaymentDTO {
  appointmentId: number;
  amount: number;
  paymentMethod: string;
}