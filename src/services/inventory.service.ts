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
export const createInventoryItem = async (
  data: Omit<Material, "id">
): Promise<Material> => {

  const res = await API.post(
    "/materials",
    data
  );

  return res.data;
};



/*
|--------------------------------------------------------------------------
| UPDATE STOCK
|--------------------------------------------------------------------------
*/
export const updateInventoryStock = async (
  id: number,
  quantity: number
): Promise<Material> => {

  const res = await API.patch(
    `/materials/${id}/stock`,
    {
      quantity,
    }
  );

  return res.data;
};



/*
|--------------------------------------------------------------------------
| DELETE MATERIAL
|--------------------------------------------------------------------------
*/
export const deleteInventoryItem = async (
  id: number
): Promise<void> => {

  await API.delete(
    `/materials/${id}`
  );

};