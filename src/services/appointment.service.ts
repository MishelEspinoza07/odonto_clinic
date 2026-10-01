import API from "../api";

export const createAppointment = async (data: {
  dentistId: number;
  date: string;
  time: string;
  reason?: string;
}) => {
  const res = await API.post("/appointments", data);
  return res.data.data;
};

export const getAppointmentsByPatient = async () => {
  const res = await API.get("/appointments/my");
  return res.data.data;
};

export const getAppointmentsByDentist = async () => {
  const res = await API.get("/appointments/dentist");
  return res.data.data;
};

export const getAppointmentById = async (id: number) => { 
  const res = await API.get(`/appointments/${id}`);
  return res.data.data;
}

export const getDentistCalendar = async (month: string) => {
  const res = await API.get("/appointments/calendar", {
    params: { month },
  });

  return res.data.data;
};

export const updateAppointmentStatus = async (
  id: number,
  status:
    | "PENDING"
    | "CONFIRMED"
    | "COMPLETED"
    | "CANCELLED"
) => {
  const res = await API.put(
    `/appointments/${id}/status`,
    { status }
  );

  return res.data.data;
};

export const getConfirmedAppointmentsAdmin = async () => {
  const res = await API.get("/appointments/admin");
  return res.data.data;
};

export const deleteAppointment = async (id: number) => {
  const res = await API.delete(`/appointments/${id}`);
  return res.data.data;
};

export const setAppointmentAmount = async (
  id: number,
  amount: number
) => {
  const res = await API.put(`/appointments/${id}/amount`, { amount });
  return res.data.data;
};