import { useState } from "react";
import { uploadMedicalDocument } from "../../services/medicalRecord.service"; // ✅ FIX

const UploadMedicalDocumentPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  const patientId = "123"; // simulado

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Selecciona un archivo");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await uploadMedicalDocument(file, patientId);
      setMessage("Documento subido correctamente");
      console.log("Resultado OCR:", response.extractedData);
    } catch (error) {
      setMessage("Error al subir el documento");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Subir Documento Médico</h2>

      <input type="file" onChange={handleFileChange} />

      {preview && (
        <div style={{ marginTop: "10px" }}>
          <p>Vista previa:</p>
          <img src={preview} alt="preview" width="200" />
        </div>
      )}

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Subiendo..." : "Subir documento"}
      </button>

      {message && <p>{message}</p>}
    </div>
  );
};

export default UploadMedicalDocumentPage;