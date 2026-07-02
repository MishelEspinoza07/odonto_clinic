import { useNavigate } from "react-router-dom";

const PaymentSuccessPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>✅ Pago Exitoso</h2>
      <p>Tu cita ha sido confirmada correctamente.</p>

      <button onClick={() => navigate("/patient/dashboard")}>
        Ir al Dashboard
      </button>
    </div>
  );
};

export default PaymentSuccessPage;