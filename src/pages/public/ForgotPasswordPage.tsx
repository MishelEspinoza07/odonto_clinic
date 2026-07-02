import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { recoverPassword }
from "../../services/public.service";

const ForgotPasswordPage = () => {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleRecover = async () => {

    if (!email) {
      alert("Ingrese un correo");
      return;
    }

    setLoading(true);

    try {

      await recoverPassword({
        email,
      });

      alert(
        "📧 Se envió un enlace de recuperación"
      );

      navigate("/login");

    } catch {
      alert("Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h2 style={styles.title}>
          🔑 Recuperar Contraseña
        </h2>

        <p style={styles.subtitle}>
          Ingresa tu correo electrónico
        </p>

        <input
          type="email"
          value={email}
          onChange={(e)=>
            setEmail(e.target.value)
          }
          placeholder="Correo"
          style={styles.input}
        />

        <button
          onClick={handleRecover}
          style={styles.button}
        >
          {
            loading
            ? "Enviando..."
            : "Enviar recuperación"
          }
        </button>

        <button
          style={styles.back}
          onClick={() =>
            navigate("/login")
          }
        >
          Volver
        </button>

      </div>

    </div>
  );
};

const styles:
Record<string, React.CSSProperties> = {

  container:{
    minHeight:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"var(--background)",
  },

  card:{
    width:"400px",
    background:"white",
    padding:"30px",
    borderRadius:"16px",
  },

  title:{
    color:"var(--primary)"
  },

  subtitle:{
    marginBottom:"20px"
  },

  input:{
    width:"100%",
    padding:"10px",
    borderRadius:"8px",
    marginBottom:"15px",
  },

  button:{
    width:"100%",
    padding:"12px",
    border:"none",
    borderRadius:"8px",
    background:"var(--primary)",
    color:"white",
  },

  back:{
    marginTop:"10px",
    background:"transparent",
    border:"none",
  }
};

export default ForgotPasswordPage;