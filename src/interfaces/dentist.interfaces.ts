export interface Dentist {
  id: number;

  specialty?: string;

  licenseNumber?: string;

  yearsExperience?: number;

  description?: string;

  approvalStatus?: "PENDING" | "APPROVED" | "REJECTED";

  user: {
    id: number;
    name: string;
    email: string;
  };
}