export interface Dentist {
  id: number;
  specialty?: string;
  licenseNumber?: string;
  yearOfExperience?: number;
  description?: string;
  phone?: string;
  location?: string;
  approvalStatus?: "PENDING" | "APPROVED" | "REJECTED";

  user: {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
  };
}