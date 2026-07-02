import API from "../api";

import type {
  Material,
  CreateMaterialDTO,
  UpdateMaterialDTO,
} from "../interfaces/material.interfaces";

/*
|--------------------------------------------------------------------------
| OBTENER TODOS
|--------------------------------------------------------------------------
*/

export const getMaterials = async (): Promise<Material[]> => {
  const res = await API.get("/materials");

  return res.data;
};

/*
|--------------------------------------------------------------------------
| OBTENER UNO
|--------------------------------------------------------------------------
*/

export const getMaterialById = async (
  id: number
): Promise<Material> => {
  const res = await API.get(`/materials/${id}`);

  return res.data;
};

/*
|--------------------------------------------------------------------------
| CREAR
|--------------------------------------------------------------------------
*/

export const createMaterial = async (
  data: CreateMaterialDTO
): Promise<Material> => {
  const res = await API.post("/materials", data);

  return res.data;
};

/*
|--------------------------------------------------------------------------
| ACTUALIZAR
|--------------------------------------------------------------------------
*/

export const updateMaterial = async (
  id: number,
  data: UpdateMaterialDTO
): Promise<Material> => {
  const res = await API.put(`/materials/${id}`, data);

  return res.data;
};

/*
|--------------------------------------------------------------------------
| ELIMINAR
|--------------------------------------------------------------------------
*/

export const deleteMaterial = async (
  id: number
) => {
  const res = await API.delete(`/materials/${id}`);

  return res.data;
};