export interface PatientUser {
  name: string;
  email: string;
}

export interface Patient {
  birthDate: string | undefined;
  id: number;
  user: PatientUser;
  phone?: string;
  gender?: "male" | "female";
  address?: string;
  createdAt?: string;
}