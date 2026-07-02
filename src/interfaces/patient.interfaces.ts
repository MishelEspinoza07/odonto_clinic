export interface PatientUser {
  name: string;
  email: string;
}

export interface Patient {
  id: number;
  user: PatientUser;
  phone?: string;
  age?: number;
  gender?: "male" | "female";
  address?: string;
  createdAt?: string;
}