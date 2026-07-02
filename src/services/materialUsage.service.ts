import API from "../api";

import type {
  MaterialUsageItem,
} from "../interfaces/material.interfaces";

/*
|--------------------------------------------------------------------------
| REGISTRAR USO DE MATERIALES
|--------------------------------------------------------------------------
*/

export const registerMaterialUsage = async (
  appointmentId: number,
  materials: MaterialUsageItem[]
) => {

  const res = await API.post(
    `/material-usage/${appointmentId}`,
    {
      materials,
    }
  );

  return res.data;
};

/*
|--------------------------------------------------------------------------
| OBTENER MATERIALES USADOS EN UNA CITA
|--------------------------------------------------------------------------
*/

export const getMaterialUsage = async (
  appointmentId: number
) => {

  const res = await API.get(
    `/material-usage/${appointmentId}`
  );

  return res.data;
};