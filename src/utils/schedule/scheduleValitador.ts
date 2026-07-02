import { overlap, isBetween } from "./timeUtils";

interface Slot {
  start: string;
  end: string;
}

interface Schedule {
  day: string;
  slots: Slot[];
}

/**
 * 1. Validar si está dentro del horario del dentista
 */
export const isInsideWorkingHours = (
  schedule: Schedule,
  start: string,
  end: string
): boolean => {
  return schedule.slots.some((slot) =>
    isBetween(start, slot.start, slot.end) &&
    isBetween(end, slot.start, slot.end)
  );
};

/**
 * 2. Validar choque con citas existentes
 */
export const hasAppointmentConflict = (
  appointments: any[],
  start: string,
  end: string
): boolean => {
  return appointments.some((a) =>
    overlap(a.start, a.end, start, end)
  );
};