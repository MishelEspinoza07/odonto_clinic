import { useState } from "react";

interface MedicalRecord {
  id: string;
  patientName: string;
  date: string;
  description: string;
  diagnosis: string;
  treatment: string;
  createdBy: "dentist" | "patient";
}

const PatientMedicalRecordPage = () => {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    patientName: "",
    description: "",
    diagnosis: "",
    treatment: "",
  });

  const handleCreate = () => {
    if (!form.patientName || !form.description || !form.diagnosis || !form.treatment) {
      alert("Completa todos los campos");
      return;
    }

    const newRecord: MedicalRecord = {
      id: Date.now().toString(),
      patientName: form.patientName,
      date: new Date().toISOString().split("T")[0],
      description: form.description,
      diagnosis: form.diagnosis,
      treatment: form.treatment,
      createdBy: "dentist",
    };

    setRecords((prev) => [newRecord, ...prev]);

    setForm({
      patientName: "",
      description: "",
      diagnosis: "",
      treatment: "",
    });

    setShowForm(false);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Historial Médico</h2>

      {/* Barra de acciones */}
      <div style={styles.actionsBar}>
        <button style={styles.processBtn}>
          Procesar archivo
        </button>

        <button
          style={styles.manualBtn}
          onClick={() => setShowForm(true)}
        >
          Nuevo historial manual
        </button>
      </div>

      {/* FORMULARIO */}
      {showForm && (
        <div style={styles.card}>
          <h3 style={styles.formTitle}>Nuevo historial médico</h3>

          <input
            style={styles.input}
            placeholder="Nombre del paciente"
            value={form.patientName}
            onChange={(e) => setForm({ ...form, patientName: e.target.value })}
          />

          <textarea
            style={styles.textarea}
            placeholder="Descripción del caso"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <input
            style={styles.input}
            placeholder="Diagnóstico"
            value={form.diagnosis}
            onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
          />

          <input
            style={styles.input}
            placeholder="Tratamiento"
            value={form.treatment}
            onChange={(e) => setForm({ ...form, treatment: e.target.value })}
          />

          <div style={styles.actions}>
            <button
              style={styles.cancelBtn}
              onClick={() => setShowForm(false)}
            >
              Cancelar
            </button>

            <button style={styles.saveBtn} onClick={handleCreate}>
              Guardar historial
            </button>
          </div>
        </div>
      )}

      {/* LISTA DE REGISTROS */}
      <div style={styles.list}>
        {records.map((r) => (
          <div key={r.id} style={styles.record}>
            <strong>{r.patientName}</strong>
            <p><b>Nombre:</b>{r.patientName}</p>
            <p><b>Fecha:</b> {r.date}</p>
            <p><b>Descripción:</b> {r.description}</p>
            <p><b>Diagnóstico:</b> {r.diagnosis}</p>
            <p><b>Tratamiento:</b> {r.treatment}</p>
          </div>
        ))}
      </div>

      {records.length === 0 && (
        <div style={styles.empty}>No hay historiales registrados aún.</div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    background: "#FFF7FA",
    minHeight: "100vh",
  },

  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 700,
    color: "#1f2937",
  },

  actionsBar: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },

  processBtn: {
    background: "#5A1028",
    color: "#ffffff",
    border: "none",
    padding: "11px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 500,
  },

  manualBtn: {
    background: "#7B1E3A",
    color: "#ffffff",
    border: "none",
    padding: "11px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
  },

  card: {
    background: "#ffffff",
    border: "1px solid #e5d7df",
    padding: "24px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  formTitle: {
    margin: "0 0 12px 0",
    color: "#1f2937",
    fontSize: "20px",
  },

  input: {
    padding: "12px 14px",
    border: "1px solid #d1b8c7",
    borderRadius: "8px",
    fontSize: "15px",
    background: "#ffffff",
    outline: "none",
  },

  textarea: {
    padding: "12px 14px",
    border: "1px solid #d1b8c7",
    borderRadius: "8px",
    fontSize: "15px",
    background: "#ffffff",
    minHeight: "100px",
    outline: "none",
    resize: "vertical",
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "10px",
  },

  saveBtn: {
    background: "#7B1E3A",
    color: "#ffffff",
    border: "none",
    padding: "11px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
  },

  cancelBtn: {
    background: "#9f1239",
    color: "#ffffff",
    border: "none",
    padding: "11px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  record: {
    background: "#ffffff",
    border: "1px solid #e5d7df",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  },

  empty: {
    textAlign: "center",
    padding: "40px",
    color: "#6b7280",
    fontSize: "16px",
    background: "#ffffff",
    borderRadius: "12px",
    border: "1px solid #e5d7df",
  },
};

export default PatientMedicalRecordPage;