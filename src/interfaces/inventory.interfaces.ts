export interface InventoryItem {
  id: number;

  name: string;

  category: string;

  quantity: number;

  status: "available" | "low" | "out";

  supplier?: string;

  createdAt?: string;
}