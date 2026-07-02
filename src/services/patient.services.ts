import API from "../api";
import type { MedicalDocument } from "../interfaces/medicalRecord.interface";

import type { Patient } from "../interfaces/patient.interfaces";

/* =========================
   📄 SUBIR DOCUMENTO (YA LO TENÍAS)
========================= */

export const uploadMedicalDocument = async (
  file: File,
  patientId: string
): Promise<MedicalDocument> => {
  const formData = new FormData();

  formData.append("file", file);

  formData.append("patientId", patientId);

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: "1",
        patientId,
        fileName: file.name,
        fileUrl: URL.createObjectURL(file),
        uploadDate: new Date().toISOString(),
        extractedData: "Simulación OCR: paciente sin alergias",
      });
    }, 1500);
  });
};


/*
|--------------------------------------------------------------------------
| OBTENER TODOS
|--------------------------------------------------------------------------
*/
export const getPatients = async (): Promise<Patient[]> => {
  const res = await API.get("/patients");
  return res.data;
};

/*
|--------------------------------------------------------------------------
| OBTENER POR ID
|--------------------------------------------------------------------------
*/
export const getPatientById = async (id: number): Promise<Patient> => {
  const res = await API.get(`/patients/${id}`);
  return res.data;
};

/*
|--------------------------------------------------------------------------
| ELIMINAR
|--------------------------------------------------------------------------
*/
export const deletePatient = async (id: number) => {
  const res = await API.delete(`/patients/${id}`);
  return res.data;
};