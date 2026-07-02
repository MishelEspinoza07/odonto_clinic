export interface TimeSlot {
  start: string;
  end: string;
}

export interface DaySchedule {
  day: string;
  enabled: boolean;
  slots: TimeSlot[];
}

export interface DentistSchedule {
  dentistId: number;
  schedules: DaySchedule[];
}