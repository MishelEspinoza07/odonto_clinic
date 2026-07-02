export interface MedicalDocument {
  id?: string;
  patientId: string;
  fileUrl?: string;
  fileName: string;
  uploadDate?: string;
  extractedData?: string; // resultado OCR
}