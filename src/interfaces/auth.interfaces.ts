export interface LoginRequest {
  email: string;
  password: string;
}

export interface User{
  id: number;
  name: string;
  email: string;
  password: string;
  role: "patient" | "dentist" | "admin";
}

export interface AuthResponse {
  user: User;
  token: string;
}