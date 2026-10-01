export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export interface Appointment {

  id:number;

  date:string;

  time:string;

  reason?:string;

  amount?:number;

  status:AppointmentStatus;

  patient?:{
    id:number;

    user:{
      name:string;
      email:string;
    };
  };

  dentist?:{
    id:number;

    user:{
      name:string;
      email:string;
    };
  };

}
export interface CreateAppointmentDTO {
  patientId: number;
  dentistId: number;

  patientName?: string;
  dentistName?: string;

  date: string;

  start: string;
  end: string;

  reason?: string;
}