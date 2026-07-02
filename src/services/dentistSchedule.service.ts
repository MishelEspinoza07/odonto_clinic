import API from "../api";

export const getSchedulesByDentist = async (dentistId: number) => {
  const res = await API.get(
    `/dentist-schedules/dentist/${dentistId}`
  );
  return res.data;
};

export const getMySchedules = async () => {
  const res = await API.get(
    "/dentist-schedules/my"
  );
  return res.data;
};

/*
----------------------------------------
GUARDAR HORARIO (CORRECTO)
----------------------------------------
*/
export const saveScheduleByDentist = async (data: {
  date: string;
  slots: { start: string; end: string }[];
}) => {
  const res = await API.post(
    "/dentist-schedules",
    data
  );
  return res.data;
};

/*
----------------------------------------
ELIMINAR HORARIO
----------------------------------------
*/
export const deleteSchedule = async (id: number) => {
  const res = await API.delete(
    `/dentist-schedules/${id}`
  );
  return res.data;
};