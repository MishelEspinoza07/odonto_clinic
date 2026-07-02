export interface Report {
  id: number;

  title: string;

  type:
    | "appointments"
    | "payments"
    | "patients"
    | "inventory";

  generatedAt: string;

  generatedBy: string;

  totalRecords: number;
}