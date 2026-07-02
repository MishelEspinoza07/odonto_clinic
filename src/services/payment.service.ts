import type {
  Payment,
  PaymentStatus,
  CreatePaymentDTO,
} from "../interfaces/payment.interfaces";

const STORAGE_KEY = "payments";

/*
|--------------------------------------------------------------------------
| HELPERS
|--------------------------------------------------------------------------
*/

const getStoredPayments =
  (): Payment[] => {
    const data =
      localStorage.getItem(
        STORAGE_KEY
      );

    return data
      ? JSON.parse(data)
      : [];
  };

const savePayments = (
  payments: Payment[]
) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(payments)
  );
};

/*
|--------------------------------------------------------------------------
| GET ALL PAYMENTS
|--------------------------------------------------------------------------
*/

export const getPayments =
  async (): Promise<Payment[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(
          getStoredPayments()
        );
      }, 300);
    });
  };

/*
|--------------------------------------------------------------------------
| GET PAYMENT BY ID
|--------------------------------------------------------------------------
*/

export const getPaymentById =
  async (
    id: number
  ): Promise<Payment | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const payments =
          getStoredPayments();

        const payment =
          payments.find(
            (p) => p.id === id
          ) || null;

        resolve(payment);
      }, 300);
    });
  };

/*
|--------------------------------------------------------------------------
| GET PAYMENTS BY PATIENT
|--------------------------------------------------------------------------
*/

export const getPaymentsByPatient =
  async (
    patientId: number
  ): Promise<Payment[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const payments =
          getStoredPayments();

        resolve(
          payments.filter(
            (p) =>
              p.patientId ===
              patientId
          )
        );
      }, 300);
    });
  };

/*
|--------------------------------------------------------------------------
| CREATE PAYMENT
|--------------------------------------------------------------------------
*/

export const processPayment =
  async (
    data: CreatePaymentDTO
  ): Promise<Payment> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const payments =
          getStoredPayments();

        const newPayment: Payment =
          {
            id: Date.now(),

            appointmentId:
              data.appointmentId,

            patientId:
              data.patientId,

            patientName:
              data.patientName,

            amount: data.amount,

            method: data.method,

            date:
              new Date().toISOString(),

            status: "PENDING",
          };

        payments.push(
          newPayment
        );

        savePayments(payments);

        console.log(
          "Pago registrado:",
          newPayment
        );

        resolve(newPayment);
      }, 800);
    });
  };

/*
|--------------------------------------------------------------------------
| UPDATE STATUS
|--------------------------------------------------------------------------
*/

export const updatePaymentStatus =
  async (
    id: number,
    status: PaymentStatus
  ): Promise<Payment | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const payments =
          getStoredPayments();

        const index =
          payments.findIndex(
            (p) => p.id === id
          );

        if (index === -1) {
          resolve(null);
          return;
        }

        payments[index].status =
          status;

        savePayments(payments);

        resolve(payments[index]);
      }, 300);
    });
  };

/*
|--------------------------------------------------------------------------
| DELETE PAYMENT
|--------------------------------------------------------------------------
*/

export const deletePayment =
  async (
    id: number
  ): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const payments =
          getStoredPayments();

        const filtered =
          payments.filter(
            (p) => p.id !== id
          );

        savePayments(filtered);

        resolve(true);
      }, 300);
    });
  };