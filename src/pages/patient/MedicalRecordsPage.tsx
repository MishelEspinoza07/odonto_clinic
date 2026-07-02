import { useState, useEffect } from "react";
import Tesseract from "tesseract.js";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

interface ParsedData {
  paciente?: string;
  fecha?: string;
  diagnostico?: string;
}

interface HistoryItem {
  id: string;
  text: string;
  parsed: ParsedData;
  createdAt: string;
}

const STORAGE_KEY = "medical_history_ai";

const MedicalRecordsPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [parsed, setParsed] = useState<ParsedData | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      setHistory(JSON.parse(data));
    }
  }, []);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const processImage = async (image: File | Blob) => {
    const result = await Tesseract.recognize(image, "spa");
    return result.data.text;
  };

  const processPDF = async (file: File) => {
    const arrayBuffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
    }).promise;

    let fullText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);

      const viewport = page.getViewport({
        scale: 1.5,
      });

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) continue;

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({
        canvasContext: ctx,
        viewport,
        canvas,
      }).promise;

      const blob: Blob = await new Promise(
        (resolve, reject) => {
          canvas.toBlob((b) =>
            b ? resolve(b) : reject("Error")
          );
        }
      );

      const pageText = await processImage(blob);

      fullText += pageText + "\n";
    }

    return fullText;
  };

  const parseMedicalText = (
    text: string
  ): ParsedData => {
    const paciente = text.match(
      /Paciente[:\s]+([A-Za-zÁÉÍÓÚáéíóúÑñ\s]+)/i
    );

    const fecha = text.match(
      /(\d{2}\/\d{2}\/\d{4})/
    );

    const diagnostico = text.match(
      /Diagn[oó]stico[:\s]+([A-Za-zÁÉÍÓÚáéíóúÑñ\s]+)/i
    );

    return {
      paciente: paciente?.[1]?.trim(),
      fecha: fecha?.[1],
      diagnostico: diagnostico?.[1]?.trim(),
    };
  };

  const handleProcess = async () => {
    if (!file) {
      alert("Seleccione un archivo.");
      return;
    }

    setLoading(true);
    setText("");
    setParsed(null);

    try {
      const extracted =
        file.type === "application/pdf"
          ? await processPDF(file)
          : await processImage(file);

      setText(extracted);
      setParsed(parseMedicalText(extracted));
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al procesar el documento.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (!text || !parsed) {
      alert("No existen datos para guardar.");
      return;
    }

    const newItem: HistoryItem = {
      id: Date.now().toString(),
      text,
      parsed,
      createdAt: new Date().toLocaleString(),
    };

    const updatedHistory = [newItem, ...history];

    setHistory(updatedHistory);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedHistory)
    );

    alert("✅ Historial guardado correctamente.");
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>
        Historial Clínico Inteligente
      </h1>

      <p style={styles.description}>
        Digitaliza documentos médicos mediante Inteligencia
        Artificial. Sube imágenes o archivos PDF para extraer
        automáticamente la información clínica.
      </p>

      {/* CARD DE CARGA */}

      <div style={styles.uploadCard}>

        <div style={styles.uploadIcon}>
          🦷
        </div>

        <h2 style={styles.uploadTitle}>
          Cargar Historial Médico
        </h2>

        <p style={styles.uploadText}>
          Selecciona un archivo en formato PDF o una imagen
          para comenzar el análisis automático.
        </p>

        <label style={styles.uploadBtn}>
          Seleccionar archivo

          <input
            hidden
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
          />
        </label>

        {file && (
          <p style={styles.fileName}>
            📎 {file.name}
          </p>
        )}

        <button
          style={styles.button}
          onClick={handleProcess}
        >
          {loading
            ? "Procesando documento..."
            : "Procesar documento"}
        </button>

      </div>

        {/* TEXTO EXTRAÍDO */}

      {text && (
        <div style={styles.card}>
          <h2 style={styles.subtitle}>
            Texto Extraído
          </h2>

          <textarea
            value={text}
            readOnly
            style={styles.textarea}
          />

          <button
            style={styles.saveButton}
            onClick={handleSave}
          >
            Guardar Historial
          </button>
        </div>
      )}

      {/* DATOS DETECTADOS */}

      {parsed && (
        <div style={styles.card}>
          <h2 style={styles.subtitle}>
            Información Detectada
          </h2>

          <div style={styles.grid}>
            <div style={styles.item}>
              <span style={styles.label}>
                Paciente
              </span>

              <span style={styles.value}>
                {parsed.paciente || "No detectado"}
              </span>
            </div>

            <div style={styles.item}>
              <span style={styles.label}>
                Fecha
              </span>

              <span style={styles.value}>
                {parsed.fecha || "No detectada"}
              </span>
            </div>

            <div style={styles.item}>
              <span style={styles.label}>
                Diagnóstico
              </span>

              <span style={styles.value}>
                {parsed.diagnostico || "No detectado"}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* HISTORIAL */}

      <div style={styles.card}>
        <h2 style={styles.subtitle}>
          Historial Guardado
        </h2>

        {history.length === 0 ? (
          <p style={styles.empty}>
            No existen historiales almacenados.
          </p>
        ) : (
          history.map((h) => (
            <div
              key={h.id}
              style={styles.historyCard}
            >
              <div style={styles.historyHeader}>
                <span style={styles.historyName}>
                  {h.parsed.paciente || "Paciente"}
                </span>

                <span style={styles.historyDate}>
                  {h.createdAt}
                </span>
              </div>

              <span style={styles.historyDiagnosis}>
                {h.parsed.diagnostico ||
                  "Sin diagnóstico"}
              </span>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default MedicalRecordsPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "35px",
    minHeight: "100vh",
    background: "#FFF7FA",
    fontFamily: "Inter, sans-serif",
  },

  title: {
    fontSize: "32px",
    fontWeight: 700,
    color: "#7B1E3A",
    marginBottom: "10px",
  },

  description: {
    color: "#666",
    fontSize: "16px",
    marginBottom: "35px",
    lineHeight: 1.6,
    maxWidth: "850px",
  },

  uploadCard: {
    background: "#FFFFFF",
    border: "2px dashed #A63A5B",
    borderRadius: "20px",
    padding: "45px",
    textAlign: "center",
    marginBottom: "30px",
    boxShadow: "0 10px 35px rgba(123,30,58,.08)",
  },

  uploadIcon: {
    fontSize: "48px",
    marginBottom: "15px",
  },

  uploadTitle: {
    color: "#7B1E3A",
    fontSize: "24px",
    fontWeight: 700,
    marginBottom: "12px",
  },

  uploadText: {
    color: "#666",
    fontSize: "15px",
    marginBottom: "25px",
    lineHeight: 1.6,
  },

  uploadBtn: {
    display: "inline-block",
    padding: "14px 28px",
    background: "#7B1E3A",
    color: "#fff",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all .25s ease",
    boxShadow: "0 8px 18px rgba(123,30,58,.25)",
  },

  fileName: {
    marginTop: "18px",
    color: "#7B1E3A",
    fontWeight: 600,
    fontSize: "15px",
  },

  button: {
    marginTop: "25px",
    padding: "14px 30px",
    background: "#7B1E3A",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    transition: "all .25s ease",
    boxShadow: "0 8px 18px rgba(123,30,58,.25)",
  },

  saveButton: {
    marginTop: "20px",
    padding: "14px 30px",
    background: "#A63A5B",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    transition: "all .25s ease",
    boxShadow: "0 8px 18px rgba(166,58,91,.25)",
  },

  card: {
    background: "#FFFFFF",
    borderRadius: "20px",
    padding: "28px",
    marginBottom: "28px",
    boxShadow: "0 10px 35px rgba(0,0,0,.08)",
  },

  subtitle: {
    color: "#7B1E3A",
    fontWeight: 700,
    fontSize: "22px",
    marginBottom: "20px",
  },

  textarea: {
    width: "100%",
    minHeight: "220px",
    borderRadius: "14px",
    border: "1px solid #E5D6DC",
    padding: "18px",
    resize: "vertical",
    outline: "none",
    background: "#FFF7FA",
    fontSize: "14px",
    lineHeight: 1.6,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "18px",
  },

  item: {
    background: "#FFF7FA",
    border: "1px solid #EFD6DF",
    borderRadius: "16px",
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    boxShadow: "0 4px 12px rgba(123,30,58,.05)",
  },

  label: {
    color: "#7B1E3A",
    fontWeight: 700,
    fontSize: "14px",
  },

  value: {
    color: "#555",
    fontSize: "15px",
  },

  empty: {
    color: "#777",
    textAlign: "center",
    padding: "15px",
  },

  historyCard: {
    padding: "18px",
    border: "1px solid #EFD6DF",
    borderRadius: "14px",
    marginBottom: "15px",
    background: "#FFF7FA",
    boxShadow: "0 4px 12px rgba(123,30,58,.05)",
  },

  historyHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
    flexWrap: "wrap",
  },

  historyName: {
    fontWeight: 700,
    color: "#7B1E3A",
  },

  historyDate: {
    color: "#777",
    fontSize: "13px",
  },

  historyDiagnosis: {
    color: "#555",
    fontSize: "14px",
  },
};