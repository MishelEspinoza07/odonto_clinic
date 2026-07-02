export type UserRole =
  | "admin"
  | "dentist"
  | "patient";

export interface AdminUser {
  id: number;

  name: string;

  email: string;

  role: UserRole;

  active: boolean;

  createdAt: string;
}