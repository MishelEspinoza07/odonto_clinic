import API from "../../api";

export interface ScheduleSlot {
  start: string; // formato "HH:mm"
  end: string;   // formato "HH:mm"
}

export interface SaveScheduleDTO {
  date: string; // formato "YYYY-MM-DD"
  slots: ScheduleSlot[];
}

export const getSchedulesByDentist = async (dentistId: number) => {
  const res = await API.get(`/dentist-schedules/dentist/${dentistId}`);
  return res.data;
};

export const getMySchedules = async () => {
  const res = await API.get("/dentist-schedules/my");
  return res.data;
};

/*
----------------------------------------
GUARDAR / ACTUALIZAR HORARIO
----------------------------------------
*/
export const saveScheduleByDentist = async (data: SaveScheduleDTO) => {
  if (!data.date || !Array.isArray(data.slots)) {
    throw new Error("La fecha y los slots son obligatorios");
  }

  // Filtramos slots vacíos o inválidos
  const validSlots = data.slots.filter(
    (slot) => slot.start?.trim() && slot.end?.trim()
  );

  if (validSlots.length === 0) {
    throw new Error("Debes agregar al menos un horario válido");
  }

  const res = await API.post("/dentist-schedules", {
    date: data.date,
    slots: validSlots,
  });

  return res.data;
};

/*
----------------------------------------
ELIMINAR HORARIO
----------------------------------------
*/
export const deleteSchedule = async (id: number) => {
  const res = await API.delete(`/dentist-schedules/${id}`);
  return res.data;
};