// src/interfaces/medicalRecord.interface.ts

/**
 * Tipo de entidad detectada por el motor de NLP al analizar el
 * texto del documento clínico (no es OCR: el OCR solo convierte imagen
 * a texto; aquí ese texto ya se interpreta clínicamente).
 */
export type NLPEntityType =
  | "condition"     // diagnóstico / condición
  | "medication"     // medicamento
  | "allergy"        // alergia
  | "procedure"      // procedimiento / estudio
  | "date"           // fecha clínicamente relevante
  | "other";

export interface NLPEntity {
  type: NLPEntityType;
  value: string;
  /** confianza del modelo, 0 a 1 */
  confidence?: number;
}

/**
 * Resultado estructurado del análisis NLP del documento.
 */
export interface NLPExtraction {
  /** resumen breve generado por el modelo */
  summary?: string;
  entities?: NLPEntity[];
  conditions?: string[];
  medications?: string[];
  allergies?: string[];
  /** texto plano de respaldo, por si el front solo quiere mostrar algo */
  rawText?: string;
}

export type MedicalDocumentStatus =
  | "uploading"
  | "processing" // el NLP está corriendo
  | "completed"
  | "error";

export interface MedicalDocument {
  id?: string;
  patientId: string;
  fileName: string;
  mimeType?: string;
  fileSize?: number;

  /**
   * URL temporal (blob) solo válida durante la sesión en la que se subió
   * el archivo. No se debe usar para persistencia ni para reabrir el
   * documento tras recargar la página.
   */
  fileUrl?: string;

  /**
   * Contenido persistido del archivo como data URL en base64.
   * Esto es lo que permite reabrir el documento original después de
   * recargar la app (a diferencia de fileUrl, que se pierde).
   */
  fileData?: string;

  uploadDate?: string;
  status?: MedicalDocumentStatus;

  /** mensaje de error si status === "error" */
  errorMessage?: string;

  /** @deprecated usar nlpData. Se mantiene por compatibilidad. */
  extractedData?: string;

  /** resultado estructurado del análisis NLP */
  nlpData?: NLPExtraction;
}
