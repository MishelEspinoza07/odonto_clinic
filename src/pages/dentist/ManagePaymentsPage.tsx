import { useEffect, useState } from "react";

import type {
  Payment,
  PaymentStatus,
} from "../../interfaces/payment.interfaces";

import {
  deletePayment,
  getPayments,
  confirmPayment,
  rejectPayment,
} from "../../services/payment.service";

const getStatusColor = (status: PaymentStatus) => {
  switch (status) {
    case "PAID":
      return "#16A34A";
    case "CANCELLED":
      return "#B91C1C";
    default:
      return "#D97706";
  }
};

const ManagePaymentsPage = () => {
  const [payments, setPayments] =
    useState<Payment[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const data = await getPayments();
      setPayments(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (id: number) => {
    await confirmPayment(id);
    loadPayments();
  };

  const handleReject = async (id: number) => {
    await rejectPayment(id);
    loadPayments();
  };

  const handleDelete = async (id: number) => {
    const confirmed = confirm("¿Eliminar pago?");
    if (!confirmed) return;

    await deletePayment(id);
    loadPayments();
  };

  const filteredPayments = payments.filter((p) => {
    const text = `
      ${p.patient?.user?.name || ""}
      ${p.paymentMethod}
      ${p.status}
    `.toLowerCase();

    return text.includes(search.toLowerCase());
  });

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Gestión de Pagos
          </h1>

          <p style={styles.subtitle}>
            Control de transacciones y pagos del sistema
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Buscar pago..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchInput}
      />

      {/* TABLE */}
      <div style={styles.tableCard}>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Paciente</th>
              <th style={styles.th}>Monto</th>
              <th style={styles.th}>Método</th>
              <th style={styles.th}>Fecha</th>
              <th style={styles.th}>Estado</th>
              <th style={styles.th}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={styles.empty}>
                  Cargando...
                </td>
              </tr>
            ) : filteredPayments.length === 0 ? (
              <tr>
                <td colSpan={6} style={styles.empty}>
                  No hay pagos registrados
                </td>
              </tr>
            ) : (
              filteredPayments.map((payment) => (
                <tr
                  key={payment.id}
                  style={styles.row}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#FAF5F7")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#FFFFFF")
                  }
                >
                  <td style={styles.td}>
                    {payment.patient?.user?.name || "Sin nombre"}
                  </td>

                  <td style={styles.td}>
                    <strong>${payment.amount}</strong>
                  </td>

                  <td style={styles.td}>{payment.paymentMethod}</td>

                  <td style={styles.td}>
                    {payment.createdAt
                      ? new Date(payment.createdAt).toLocaleDateString()
                      : "Sin fecha"}
                  </td>

                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.badge,
                        background: getStatusColor(payment.status),
                      }}
                    >
                      {payment.status}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <div style={styles.actions}>

                      <button
                        style={styles.approveBtn}
                        onClick={() =>
                          handleConfirm(payment.id)
                        }
                        disabled={payment.status !== "PENDING"}
                      >
                        Aprobar
                      </button>

                      <button
                        style={styles.rejectBtn}
                        onClick={() =>
                          handleReject(payment.id)
                        }
                        disabled={payment.status !== "PENDING"}
                      >
                        Rechazar
                      </button>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDelete(payment.id)}
                      >
                        Eliminar
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default ManagePaymentsPage;
const styles: Record<string, React.CSSProperties> = {

  container: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    padding: "10px",
    background: "#F8F5F6",
    minHeight: "100vh",
  },

  header: {
    background: "#FFFFFF",
    borderRadius: "22px",
    padding: "28px 32px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.10)",
  },

  title: {
    margin: 0,
    fontSize: "30px",
    fontWeight: 700,
    color: "#7B1E3A",
  },

  subtitle: {
    marginTop: "8px",
    fontSize: "15px",
    color: "#666",
  },

  searchInput: {
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(123,30,58,.15)",
    background: "#FFFFFF",
    outline: "none",
    fontSize: "14px",
  },

  tableCard: {
    background: "#FFFFFF",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    boxShadow: "0 15px 35px rgba(123,30,58,.08)",
    overflowX: "auto",
    padding: "10px",
  },

  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: 0,
    fontSize: "14px",
  },

  th: {
    textAlign: "left",
    padding: "16px",
    background: "#F8EEF2",
    color: "#7B1E3A",
    fontWeight: 700,
    borderBottom: "2px solid #E6D6DC",
  },

  td: {
    padding: "16px",
    borderBottom: "1px solid #EFEFEF",
    color: "#444",
  },

  row: {
    transition: "all .2s ease",
  },

  badge: {
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "30px",
    fontSize: "12px",
    fontWeight: 600,
  },

  actions: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },

  approveBtn: {
    background: "#7B1E3A",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },

  rejectBtn: {
    background: "#B91C1C",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },

  deleteBtn: {
    background: "#1F2937",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },

  empty: {
    textAlign: "center",
    padding: "30px",
    color: "#7B1E3A",
  },
};