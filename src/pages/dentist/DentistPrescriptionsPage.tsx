
import { useEffect, useState } from "react";

import type {
  Prescription,
  PrescriptionMedication,
} from "../../interfaces/prescription.interfaces";

import {
  createPrescription,
  deletePrescription,
  getIssuedPrescriptions,
} from "../../services/prescription.service";

import { getPatients } from "../../services/patient.services";
import { getAppointmentsByDentist } from "../../services/appointment.service";

import type { Patient } from "../../interfaces/patient.interfaces";
import type { Appointment } from "../../interfaces/appointment.interfaces";

const emptyMedication: PrescriptionMedication = {
  name: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
};

const DentistPrescriptionsPage = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    patientId: "",
    appointmentId: "",
    diagnosis: "",
    notes: "",
  });

  const [medications, setMedications] = useState<
    PrescriptionMedication[]
  >([{ ...emptyMedication }]);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      setLoading(true);

      const [issued, patientList, myAppointments] = await Promise.all([
        getIssuedPrescriptions(),
        getPatients(),
        getAppointmentsByDentist(),
      ]);

      setPrescriptions(issued);
      setPatients(patientList);
      setAppointments(myAppointments || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const patientAppointments = appointments.filter(
    (a) => String(a.patient?.id) === form.patientId
  );

  const updateMedication = (
    index: number,
    field: keyof PrescriptionMedication,
    value: string
  ) => {
    setMedications((prev) =>
      prev.map((m, i) =>
        i === index ? { ...m, [field]: value } : m
      )
    );
  };

  const addMedication = () => {
    setMedications((prev) => [
      ...prev,
      { ...emptyMedication },
    ]);
  };

  const removeMedication = (index: number) => {
    setMedications((prev) =>
      prev.length > 1
        ? prev.filter((_, i) => i !== index)
        : prev
    );
  };

  const resetForm = () => {
    setForm({
      patientId: "",
      appointmentId: "",
      diagnosis: "",
      notes: "",
    });

    setMedications([{ ...emptyMedication }]);
  };

  const handleSubmit = async () => {
    if (!form.patientId || !form.diagnosis) {
      alert("Selecciona un paciente y escribe el diagnóstico.");
      return;
    }

    const validMedications = medications.filter(
      (m) => m.name.trim() && m.dosage.trim()
    );

    if (validMedications.length === 0) {
      alert("Agrega al menos un medicamento con nombre y dosis.");
      return;
    }

    try {
      setSaving(true);

      await createPrescription({
        patientId: Number(form.patientId),
        appointmentId: form.appointmentId
          ? Number(form.appointmentId)
          : undefined,
        diagnosis: form.diagnosis,
        notes: form.notes || undefined,
        medications: validMedications,
      });

      alert("Receta generada correctamente.");

      resetForm();
      setShowForm(false);
      loadAll();
    } catch (error: any) {
      alert(
        error?.response?.data?.message ||
          "No se pudo generar la receta."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar esta receta?")) return;

    await deletePrescription(id);
    loadAll();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Recetas Electrónicas</h1>

          <p style={styles.subtitle}>
            Genera y consulta las recetas que has emitido.
          </p>
        </div>

        <button
          style={styles.newBtn}
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? "Cancelar" : "+ Nueva receta"}
        </button>
      </div>

      {showForm && (
        <div style={styles.formCard} className="no-print">
          <div style={styles.grid2}>
            <div style={styles.field}>
              <label style={styles.label}>
                Paciente *
              </label>

              <select
                style={styles.input}
                value={form.patientId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    patientId: e.target.value,
                    appointmentId: "",
                  })
                }
              >
                <option value="">
                  Seleccionar paciente
                </option>

                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.user?.name || `Paciente #${p.id}`}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Cita relacionada (opcional)
              </label>

              <select
                style={styles.input}
                value={form.appointmentId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    appointmentId: e.target.value,
                  })
                }
                disabled={!form.patientId}
              >
                <option value="">Sin asociar</option>

                {patientAppointments.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.date} - {a.time}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>
              Diagnóstico *
            </label>

            <textarea
              style={styles.textarea}
              value={form.diagnosis}
              onChange={(e) =>
                setForm({
                  ...form,
                  diagnosis: e.target.value,
                })
              }
              placeholder="Ej. Caries dental en pieza 26, pulpitis reversible..."
            />
          </div>

          <label style={styles.label}>
            Medicamentos *
          </label>

          {medications.map((med, index) => (
            <div key={index} style={styles.medRow}>
              <input
                style={styles.medInput}
                placeholder="Medicamento"
                value={med.name}
                onChange={(e) =>
                  updateMedication(
                    index,
                    "name",
                    e.target.value
                  )
                }
              />

              <input
                style={styles.medInput}
                placeholder="Dosis (ej. 500mg)"
                value={med.dosage}
                onChange={(e) =>
                  updateMedication(
                    index,
                    "dosage",
                    e.target.value
                  )
                }
              />

              <input
                style={styles.medInput}
                placeholder="Frecuencia (ej. cada 8h)"
                value={med.frequency}
                onChange={(e) =>
                  updateMedication(
                    index,
                    "frequency",
                    e.target.value
                  )
                }
              />

              <input
                style={styles.medInput}
                placeholder="Duración (ej. 7 días)"
                value={med.duration}
                onChange={(e) =>
                  updateMedication(
                    index,
                    "duration",
                    e.target.value
                  )
                }
              />

              <input
                style={styles.medInput}
                placeholder="Indicaciones (opcional)"
                value={med.instructions}
                onChange={(e) =>
                  updateMedication(
                    index,
                    "instructions",
                    e.target.value
                  )
                }
              />

              <button
                type="button"
                style={styles.removeMedBtn}
                onClick={() => removeMedication(index)}
              >
                ✕
              </button>
            </div>
          ))}

          <button
            type="button"
            style={styles.addMedBtn}
            onClick={addMedication}
          >
            + Agregar medicamento
          </button>

          <div style={styles.field}>
            <label style={styles.label}>
              Notas adicionales
            </label>

            <textarea
              style={styles.textarea}
              value={form.notes}
              onChange={(e) =>
                setForm({
                  ...form,
                  notes: e.target.value,
                })
              }
              placeholder="Recomendaciones, próxima cita de control, etc."
            />
          </div>

          <button
            style={styles.submitBtn}
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? "Guardando..." : "Generar receta"}
          </button>
        </div>
      )}

      {loading ? (
        <p>Cargando recetas...</p>
      ) : prescriptions.length === 0 ? (
        <div style={styles.empty}>
          Aún no has emitido ninguna receta.
        </div>
      ) : (
        <div style={styles.list}>
          {prescriptions.map((rx) => {
            const expanded = expandedId === rx.id;

            return (
              <div key={rx.id} style={styles.card}>
                <div
                  style={styles.cardHeader}
                  onClick={() =>
                    setExpandedId(
                      expanded ? null : rx.id
                    )
                  }
                >
                  <div>
                    <strong>
                      {rx.patient?.user?.name || "Paciente"}
                    </strong>

                    <p style={styles.cardMeta}>
                      {new Date(
                        rx.createdAt
                      ).toLocaleDateString()}{" "}
                      · {rx.diagnosis}
                    </p>
                  </div>

                  <span>
                    {expanded ? "▲" : "▼"}
                  </span>
                </div>

                {expanded && (
                  <div
                    style={styles.cardBody}
                    id={`rx-${rx.id}`}
                  >
                    <table style={styles.table}>
                      <thead>
                        <tr>
                          <th style={styles.th}>
                            Medicamento
                          </th>

                          <th style={styles.th}>
                            Dosis
                          </th>

                          <th style={styles.th}>
                            Frecuencia
                          </th>

                          <th style={styles.th}>
                            Duración
                          </th>

                          <th style={styles.th}>
                            Indicaciones
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {rx.medications.map((m, i) => (
                          <tr key={i}>
                            <td style={styles.td}>
                              {m.name}
                            </td>

                            <td style={styles.td}>
                              {m.dosage}
                            </td>

                            <td style={styles.td}>
                              {m.frequency}
                            </td>

                            <td style={styles.td}>
                              {m.duration}
                            </td>

                            <td style={styles.td}>
                              {m.instructions || "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {rx.notes && (
                      <p style={styles.notes}>
                        <strong>Notas:</strong>{" "}
                        {rx.notes}
                      </p>
                    )}

                    <div
                      style={styles.cardActions}
                      className="no-print"
                    >
                      <button
                        style={styles.printBtn}
                        onClick={() => window.print()}
                      >
                        Imprimir
                      </button>

                      <button
                        style={styles.deleteBtn}
                        onClick={() =>
                          handleDelete(rx.id)
                        }
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
    background: "#FFFFFF",
    padding: "28px 32px",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.10)",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "28px",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "6px",
    color: "#666",
    fontSize: "14px",
  },

  newBtn: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "12px",
    padding: "12px 22px",
    fontWeight: 600,
    cursor: "pointer",
  },

  formCard: {
    background: "#FFFFFF",
    borderRadius: "18px",
    border: "1px solid #F2DDE5",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  grid2: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "14px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#7B1E3A",
  },

  input: {
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #E6D6DA",
    fontSize: "14px",
  },

  textarea: {
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #E6D6DA",
    fontSize: "14px",
    minHeight: "70px",
    fontFamily: "inherit",
    resize: "vertical",
  },

  medRow: {
    display: "grid",
    gridTemplateColumns:
      "1.2fr 1fr 1fr 1fr 1.4fr auto",
    gap: "8px",
    alignItems: "center",
  },

  medInput: {
    padding: "9px 10px",
    borderRadius: "8px",
    border: "1px solid #E6D6DA",
    fontSize: "13px",
  },

  removeMedBtn: {
    background: "#FBEAEA",
    color: "#B91C1C",
    border: "none",
    borderRadius: "8px",
    width: "32px",
    height: "32px",
    cursor: "pointer",
    fontWeight: 700,
  },

  addMedBtn: {
    alignSelf: "flex-start",
    background: "#F6E9ED",
    color: "#7B1E3A",
    border: "none",
    borderRadius: "10px",
    padding: "8px 16px",
    fontWeight: 600,
    cursor: "pointer",
  },

  submitBtn: {
    alignSelf: "flex-end",
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "12px",
    padding: "12px 26px",
    fontWeight: 700,
    cursor: "pointer",
  },

  empty: {
    background: "#FFFFFF",
    borderRadius: "18px",
    padding: "40px",
    textAlign: "center",
    color: "#999",
    border: "1px dashed #E6D6DA",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  card: {
    background: "#FFFFFF",
    borderRadius: "16px",
    border: "1px solid #F2DDE5",
    overflow: "hidden",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 22px",
    cursor: "pointer",
  },

  cardMeta: {
    margin: 0,
    color: "#777",
    fontSize: "13px",
    marginTop: "4px",
  },

  cardBody: {
    padding: "0 22px 22px",
    borderTop: "1px solid #F2DDE5",
    paddingTop: "16px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
  },

  th: {
    textAlign: "left",
    padding: "8px",
    borderBottom: "2px solid #F2DDE5",
    color: "#7B1E3A",
  },

  td: {
    padding: "8px",
    borderBottom: "1px solid #F5EDEF",
  },

  notes: {
    marginTop: "12px",
    fontSize: "14px",
    color: "#444",
  },

  cardActions: {
    display: "flex",
    gap: "10px",
    marginTop: "16px",
  },

  printBtn: {
    background: "#F6E9ED",
    color: "#7B1E3A",
    border: "none",
    borderRadius: "10px",
    padding: "10px 18px",
    cursor: "pointer",
    fontWeight: 600,
  },

  deleteBtn: {
    background: "#FBEAEA",
    color: "#B91C1C",
    border: "none",
    borderRadius: "10px",
    padding: "10px 18px",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default DentistPrescriptionsPage;
