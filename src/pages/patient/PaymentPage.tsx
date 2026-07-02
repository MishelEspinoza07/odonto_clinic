import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { processPayment } from "../../services/payment.service";

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [method, setMethod] = useState<"card" | "qr">("card");
  const [loading, setLoading] = useState(false);

  const amount = 100;

  const handlePayment = async (
    e?: React.FormEvent
  ) => {
    e?.preventDefault();

    if (!id) return;

    if (
      method === "card" &&
      (!cardNumber || !name || !expiry || !cvv)
    ) {
      alert("Complete todos los datos de la tarjeta.");
      return;
    }

    setLoading(true);

    try {
      await processPayment({
        patientId: Number(id),
        patientName: name || "Paciente",
        amount,
        method,
        appointmentId: Number(id),
      });

      alert("Pago realizado correctamente.");

      navigate("/patient/payment-success");
    } catch {
      alert("No se pudo procesar el pago.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <div style={styles.header}>

          <h1 style={styles.title}>
            Pago de cita
          </h1>

          <p style={styles.subtitle}>
            Complete la información para realizar el pago.
          </p>

        </div>

        <div style={styles.amountBox}>

          <span style={styles.amountLabel}>
            Total a pagar
          </span>

          <span style={styles.amount}>
            ${amount}
          </span>

        </div>

        {/* SELECTOR */}

        <div style={styles.switch}>

          <button
            type="button"
            onClick={() => setMethod("card")}
            style={{
              ...styles.switchBtn,
              ...(method === "card"
                ? styles.switchBtnActive
                : {}),
            }}
          >
            Tarjeta
          </button>

          <button
            type="button"
            onClick={() => setMethod("qr")}
            style={{
              ...styles.switchBtn,
              ...(method === "qr"
                ? styles.switchBtnActive
                : {}),
            }}
          >
            Código QR
          </button>

        </div>

        {/* TARJETA */}

        {method === "card" && (

          <form
            onSubmit={handlePayment}
            style={styles.form}
          >

            <div style={styles.cardPreview}>

              <span style={styles.cardChip} />

              <div style={styles.cardNumber}>
                {cardNumber ||
                  "•••• •••• •••• ••••"}
              </div>

              <div style={styles.cardFooter}>

                <div>

                  <small style={styles.cardLabel}>
                    TITULAR
                  </small>

                  <div>
                    {name || "NOMBRE COMPLETO"}
                  </div>

                </div>

                <div>

                  <small style={styles.cardLabel}>
                    VENCE
                  </small>

                  <div>
                    {expiry || "MM/AA"}
                  </div>

                </div>

              </div>

            </div>

            <input
              placeholder="Nombre del titular"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              style={styles.input}
            />

            <input
              placeholder="Número de tarjeta"
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(e.target.value)
              }
              style={styles.input}
            />

            <div style={styles.row}>

              <input
                placeholder="MM/AA"
                value={expiry}
                onChange={(e) =>
                  setExpiry(e.target.value)
                }
                style={styles.input}
              />

              <input
                placeholder="CVV"
                value={cvv}
                onChange={(e) =>
                  setCvv(e.target.value)
                }
                style={styles.input}
              />

            </div>

            <button
              type="submit"
              disabled={loading}
              style={styles.payBtn}
            >
              {loading
                ? "Procesando..."
                : "Confirmar pago"}
            </button>

          </form>

        )}

        {/* QR */}

        {method === "qr" && (

          <div style={styles.qrContainer}>

            <div style={styles.qrBox}>

              <div style={styles.qrFake}>
                QR
              </div>

            </div>

            <p style={styles.qrText}>
              Escanee este código utilizando la
              aplicación de su banco y luego confirme
              el pago.
            </p>

            <button
              disabled={loading}
              onClick={() => handlePayment()}
              style={styles.payBtn}
            >
              {loading
                ? "Procesando..."
                : "Confirmar pago"}
            </button>

          </div>

        )}

        <button
          style={styles.backBtn}
          onClick={() => navigate(-1)}
        >
          Volver
        </button>

      </div>

    </div>
  );
};

export default PaymentPage;

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "#FFF7FA",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
  },

  card: {
    width: "100%",
    maxWidth: "560px",
    background: "#FFFFFF",
    borderRadius: "22px",
    padding: "32px",
    border: "1px solid #E7D6DD",
    boxShadow: "0 15px 35px rgba(123,30,58,0.12)",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  header: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "30px",
    fontWeight: 700,
  },

  subtitle: {
    margin: 0,
    color: "#777",
    fontSize: "15px",
    lineHeight: "22px",
  },

  amountBox: {
    background: "#FAF1F4",
    border: "1px solid #E7D6DD",
    borderRadius: "16px",
    padding: "18px 22px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  amountLabel: {
    color: "#666",
    fontSize: "14px",
    fontWeight: 500,
  },

  amount: {
    color: "#7B1E3A",
    fontSize: "28px",
    fontWeight: 700,
  },

  switch: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  },

  switchBtn: {
    padding: "13px",
    borderRadius: "12px",
    border: "1px solid #D8B8C4",
    background: "#FFFFFF",
    color: "#7B1E3A",
    fontWeight: 600,
    cursor: "pointer",
    transition: ".25s",
    fontSize: "15px",
  },

  switchBtnActive: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "1px solid #7B1E3A",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  cardPreview: {
    background:
      "linear-gradient(135deg,#7B1E3A 0%,#9A3357 100%)",
    borderRadius: "20px",
    padding: "28px",
    color: "#FFFFFF",
    minHeight: "180px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "0 15px 35px rgba(123,30,58,.30)",
  },

  cardChip: {
    width: "52px",
    height: "38px",
    background: "#F8D77A",
    borderRadius: "8px",
    display: "block",
  },

  cardNumber: {
    fontSize: "24px",
    letterSpacing: "3px",
    fontWeight: 600,
  },

  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    fontSize: "14px",
  },

  cardLabel: {
    opacity: .7,
    fontSize: "11px",
    letterSpacing: "1px",
  },

  input: {
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid #D9C5CE",
    background: "#FFFFFF",
    fontSize: "15px",
    outline: "none",
    transition: ".25s",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
  },

  qrContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
  },

  qrBox: {
    padding: "18px",
    borderRadius: "18px",
    background: "#FAF1F4",
    border: "1px solid #E6D5DB",
  },

  qrFake: {
    width: "220px",
    height: "220px",
    borderRadius: "12px",
    background:
      "repeating-linear-gradient(45deg,#7B1E3A 0,#7B1E3A 8px,#FFFFFF 8px,#FFFFFF 16px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#FFFFFF",
    fontWeight: 700,
    fontSize: "22px",
  },

  qrText: {
    color: "#666",
    textAlign: "center",
    lineHeight: "24px",
    maxWidth: "360px",
    margin: 0,
  },

  payBtn: {
    width: "100%",
    padding: "15px",
    borderRadius: "12px",
    border: "none",
    background: "#7B1E3A",
    color: "#FFFFFF",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "15px",
    transition: ".25s",
  },

  backBtn: {
    width: "100%",
    padding: "15px",
    borderRadius: "12px",
    background: "#FFFFFF",
    border: "2px solid #7B1E3A",
    color: "#7B1E3A",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "15px",
    transition: ".25s",
  },
};