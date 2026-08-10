
import { useEffect, useState } from "react";

import type { Prescription } from "../../interfaces/prescription.interfaces";
import { getMyPrescriptions } from "../../services/prescription.service";

const PatientPrescriptionsPage = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      setLoading(true);

      const data = await getMyPrescriptions();

      setPrescriptions(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Mis Recetas</h1>

          <p style={styles.subtitle}>
            Recetas electrónicas emitidas por tus odontólogos.
          </p>
        </div>
      </div>

      {loading ? (
        <p>Cargando recetas...</p>
      ) : prescriptions.length === 0 ? (
        <div style={styles.empty}>
          Todavía no tienes recetas electrónicas registradas.
        </div>
      ) : (
        <div style={styles.list}>
          {prescriptions.map((rx) => {
            const expanded = expandedId === rx.id;

            return (
              <div
                key={rx.id}
                style={styles.card}
              >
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
                      Dr(a).{" "}
                      {rx.dentist?.user?.name ||
                        "Odontólogo"}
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
                  <div style={styles.cardBody}>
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
                        {rx.medications.map(
                          (m, i) => (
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
                          )
                        )}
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
                        onClick={() =>
                          window.print()
                        }
                      >
                        Imprimir / Descargar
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

const styles: Record<
  string,
  React.CSSProperties
> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  header: {
    background: "#FFFFFF",
    padding: "28px 32px",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow:
      "0 15px 35px rgba(123,30,58,.10)",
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
};

export default PatientPrescriptionsPage;
