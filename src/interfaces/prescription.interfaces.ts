export interface PrescriptionMedication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export interface Prescription {
  id: number;

  diagnosis: string;

  medications: PrescriptionMedication[];

  notes?: string;

  createdAt: string;

  patient?: {
    id: number;
    user?: {
      name: string;
      email: string;
    };
  };

  dentist?: {
    id: number;
    specialty?: string;
    user?: {
      name: string;
      email: string;
    };
  };

  appointment?: {
    id: number;
    date: string;
    time: string;
  };
}

export interface CreatePrescriptionDTO {
  patientId: number;
  appointmentId?: number;
  diagnosis: string;
  medications: PrescriptionMedication[];
  notes?: string;
}