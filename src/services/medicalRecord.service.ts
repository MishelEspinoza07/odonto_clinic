import  type { MedicalDocument } from "../interfaces/medicalRecord.interface";

// 🧠 Simulación de base de datos
let medicalRecordsMock: MedicalDocument[] = [
  {
    id: "1",
    patientId: "123",
    fileName: "historial1.png",
    fileUrl: "https://via.placeholder.com/150",
    uploadDate: new Date().toISOString(),
    extractedData: "Paciente sin alergias conocidas"
  }
];

// 📌 Obtener todos los documentos de un paciente
export const getMedicalRecordsByPatient = async (
  patientId: string
): Promise<MedicalDocument[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const records = medicalRecordsMock.filter(
        (record) => record.patientId === patientId
      );
      resolve(records);
    }, 500);
  });
};

// 📌 Obtener detalle de un documento
export const getMedicalRecordById = async (
  id: string
): Promise<MedicalDocument | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const record = medicalRecordsMock.find((r) => r.id === id) || null;
      resolve(record);
    }, 500);
  });
};

// 📌 Subir documento (UPLOAD)
export const uploadMedicalRecord = async (
  file: File,
  patientId: string
): Promise<MedicalDocument> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newRecord: MedicalDocument = {
        id: Date.now().toString(),
        patientId,
        fileName: file.name,
        fileUrl: URL.createObjectURL(file),
        uploadDate: new Date().toISOString(),
        extractedData: "Simulación OCR: datos extraídos correctamente"
      };

      medicalRecordsMock.push(newRecord);

      resolve(newRecord);
    }, 1000);
  });
};

// 📌 Eliminar documento
export const deleteMedicalRecord = async (id: string): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      medicalRecordsMock = medicalRecordsMock.filter(
        (record) => record.id !== id
      );
      resolve(true);
    }, 500);
  });
};