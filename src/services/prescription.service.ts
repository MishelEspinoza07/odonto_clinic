import API from "../api";

import type {
  Prescription,
  CreatePrescriptionDTO,
} from "../interfaces/prescription.interfaces";

/*
|--------------------------------------------------------------------------
| CREAR RECETA
|--------------------------------------------------------------------------
*/

export const createPrescription = async (
  data: CreatePrescriptionDTO
): Promise<Prescription> => {
  const res = await API.post(
    "/prescriptions",
    data
  );

  return res.data;
};

/*
|--------------------------------------------------------------------------
| MIS RECETAS - PACIENTE
|--------------------------------------------------------------------------
*/

export const getMyPrescriptions = async (): Promise<
  Prescription[]
> => {
  const res = await API.get(
    "/prescriptions/my"
  );

  return res.data;
};

/*
|--------------------------------------------------------------------------
| RECETAS EMITIDAS - ODONTÓLOGO
|--------------------------------------------------------------------------
*/

export const getIssuedPrescriptions = async (): Promise<
  Prescription[]
> => {
  const res = await API.get(
    "/prescriptions/issued"
  );

  return res.data;
};

/*
|--------------------------------------------------------------------------
| RECETAS DE UN PACIENTE
|--------------------------------------------------------------------------
*/

export const getPatientPrescriptions = async (
  patientId: number
): Promise<Prescription[]> => {
  const res = await API.get(
    `/prescriptions/patient/${patientId}`
  );

  return res.data;
};

/*
|--------------------------------------------------------------------------
| DETALLE DE RECETA
|--------------------------------------------------------------------------
*/

export const getPrescriptionById = async (
  id: number
): Promise<Prescription> => {
  const res = await API.get(
    `/prescriptions/${id}`
  );

  return res.data;
};

/*
|--------------------------------------------------------------------------
| ELIMINAR RECETA
|--------------------------------------------------------------------------
*/

export const deletePrescription = async (
  id: number
): Promise<boolean> => {
  await API.delete(
    `/prescriptions/${id}`
  );

  return true;
};