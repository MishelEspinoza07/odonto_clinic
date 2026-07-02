import API from "../api";
import type { Material } from "../interfaces/material.interfaces";

/*
|--------------------------------------------------------------------------
| GET INVENTORY (MATERIALS)
|--------------------------------------------------------------------------
*/
export const getInventory = async (): Promise<Material[]> => {
  const res = await API.get("/materials");
  return res.data;
};

/*
|--------------------------------------------------------------------------
| CREATE MATERIAL
|--------------------------------------------------------------------------
*/
export const createInventoryItem = async (data: any) => {
  const res = await API.post("/materials", data);
  return res.data;
};

/*
|--------------------------------------------------------------------------
| DELETE MATERIAL
|--------------------------------------------------------------------------
*/
export const deleteInventoryItem = async (id: number) => {
  const res = await API.delete(`/materials/${id}`);
  return res.data;
};