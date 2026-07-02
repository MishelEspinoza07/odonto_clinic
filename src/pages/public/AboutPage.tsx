import { useEffect, useState } from "react";

import {
  getClinicInfo,
} from "../../services/public.service";

import type {
  ClinicInfo,
} from "../../interfaces/public.interfaces";

const AboutPage = () => {

  const [info, setInfo] =
    useState<ClinicInfo | null>(null);

  useEffect(() => {

    getClinicInfo()
      .then(setInfo);

  }, []);

  if (!info) return <p>Cargando...</p>;

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.title}>
          🦷 {info.name}
        </h1>

        <p>
          {info.description}
        </p>

        <hr />

        <p>
          📍 {info.address}
        </p>

        <p>
          📞 {info.phone}
        </p>

        <p>
          ✉️ {info.email}
        </p>

      </div>

    </div>
  );
};

const styles:
Record<string, React.CSSProperties> = {

  container:{
    minHeight:"100vh",
    background:"var(--background)",
    padding:"40px",
  },

  card:{
    background:"white",
    padding:"30px",
    borderRadius:"16px",
    maxWidth:"800px",
    margin:"auto",
  },

  title:{
    color:"var(--primary)"
  }
};

export default AboutPage;