// src/pages/patient/MedicalRecordDetailsPage.tsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  FileText,
  Brain,
  Image as ImageIcon,
  ExternalLink,
} from "lucide-react";

import type { MedicalDocument } from "../../interfaces/medicalRecord.interface";
import { getMedicalRecordById } from "../../services/medicalRecord.service";

const MedicalRecordDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [record, setRecord] = useState<MedicalDocument | null>(null);
  const [loading, setLoading] = useState(true);

  const loadRecord = async () => {
    if (!id) return;

    try {
      const data = await getMedicalRecordById(id);
      setRecord(data);
    } catch (error) {
      console.error("Error cargando detalle", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecord();
  }, [id]);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loader} />
        <p style={styles.loadingText}>Cargando documento...</p>
      </div>
    );
  }

  if (!record) {
    return (
      <div style={styles.loadingContainer}>
        <FileText size={55} color="#7B1E3A" />
        <h2 style={{ color: "#7B1E3A", marginTop: 20 }}>
          Documento no encontrado
        </h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Detalle del Documento</h1>
          <p style={styles.subtitle}>
            Información del historial médico digital.
          </p>
        </div>

        <button
          style={styles.backButton}
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Volver
        </button>
      </div>

      {/* INFORMACIÓN */}

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <FileText size={22} color="#7B1E3A" />
          <h2 style={styles.cardTitle}>
            Información General
          </h2>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <span style={styles.label}>
              Nombre del archivo
            </span>

            <span style={styles.value}>
              {record.fileName}
            </span>
          </div>

          <div style={styles.infoItem}>
            <span style={styles.label}>
              <CalendarDays size={16} />
              Fecha de carga
            </span>

            <span style={styles.value}>
              {record.uploadDate
                ? new Date(
                    record.uploadDate
                  ).toLocaleDateString()
                : "No disponible"}
            </span>
          </div>
        </div>
      </div>

      {/* DOCUMENTO */}

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <ImageIcon size={22} color="#7B1E3A" />
          <h2 style={styles.cardTitle}>
            Vista previa
          </h2>
        </div>

        <div style={styles.previewContainer}>
          {record.fileUrl ? (
            record.fileUrl.includes("image") ||
            record.fileUrl.includes("placeholder") ? (
              <img
                src={record.fileUrl}
                alt="Documento"
                style={styles.image}
              />
            ) : (
              <a
                href={record.fileUrl}
                target="_blank"
                rel="noreferrer"
                style={styles.linkButton}
              >
                <ExternalLink size={18} />
                Abrir documento
              </a>
            )
          ) : (
            <p style={styles.empty}>
              No existe una vista previa disponible.
            </p>
          )}
        </div>
      </div>

      {/* IA */}

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <Brain size={22} color="#7B1E3A" />
          <h2 style={styles.cardTitle}>
            Datos Extraídos por IA
          </h2>
        </div>

        {record.extractedData ? (
          <div style={styles.aiBox}>
            {record.extractedData}
          </div>
        ) : (
          <div style={styles.empty}>
            No se encontraron datos extraídos.
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalRecordDetailsPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "#FFF7FA",
    padding: "35px",
    fontFamily: "Inter, sans-serif",
  },

  loadingContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    background: "#FFF7FA",
    gap: "20px",
  },

  loader: {
    width: "45px",
    height: "45px",
    border: "5px solid #EFD6DF",
    borderTop: "5px solid #7B1E3A",
    borderRadius: "50%",
  },

  loadingText: {
    color: "#555",
    fontSize: "16px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    flexWrap: "wrap",
    gap: "20px",
  },

  title: {
    color: "#7B1E3A",
    fontSize: "32px",
    fontWeight: 700,
    marginBottom: "8px",
  },

  subtitle: {
    color: "#666",
    fontSize: "15px",
  },

  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#7B1E3A",
    color: "#fff",
    border: "none",
    padding: "12px 22px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 8px 18px rgba(123,30,58,.20)",
  },

  card: {
    background: "#fff",
    borderRadius: "20px",
    padding: "28px",
    marginBottom: "28px",
    boxShadow: "0 10px 30px rgba(0,0,0,.08)",
  },

  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px",
  },

  cardTitle: {
    color: "#7B1E3A",
    fontSize: "22px",
    fontWeight: 700,
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px",
  },

  infoItem: {
    background: "#FFF7FA",
    border: "1px solid #EFD6DF",
    borderRadius: "14px",
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  label: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#7B1E3A",
    fontWeight: 700,
  },

  value: {
    color: "#555",
    lineHeight: 1.6,
  },

  previewContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "220px",
  },

  image: {
    width: "100%",
    maxWidth: "700px",
    borderRadius: "14px",
    border: "1px solid #EFD6DF",
    boxShadow: "0 8px 20px rgba(0,0,0,.08)",
  },

  linkButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    background: "#7B1E3A",
    color: "#fff",
    padding: "14px 24px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: 600,
  },

  aiBox: {
    background: "#FFF7FA",
    border: "1px solid #EFD6DF",
    borderRadius: "14px",
    padding: "20px",
    color: "#444",
    lineHeight: 1.8,
    whiteSpace: "pre-wrap",
  },

  empty: {
    color: "#777",
    textAlign: "center",
    padding: "20px",
  },
};