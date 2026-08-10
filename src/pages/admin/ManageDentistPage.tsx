import { useEffect, useState } from "react";

import type { Dentist } from "../../interfaces/dentist.interfaces";

import {
  getDentists,
  getPendingDentists,
  approveDentist,
  rejectDentist,
} from "../../services/dentist.service";


const ManageDentistsPage = () => {

  const [approvedDentists, setApprovedDentists] =
    useState<Dentist[]>([]);

  const [pendingDentists, setPendingDentists] =
    useState<Dentist[]>([]);

  const [loading, setLoading] =
    useState(true);



  useEffect(() => {
    loadDentists();
  }, []);



  const loadDentists = async () => {

    try {

      const approved = await getDentists();

      const pending = await getPendingDentists();


      setApprovedDentists(approved);

      setPendingDentists(pending);


    } catch(error){

      console.error(error);

    } finally {

      setLoading(false);

    }

  };



  const handleApprove = async(id:number)=>{

    await approveDentist(id);

    loadDentists();

  };



  const handleReject = async(id:number)=>{

    await rejectDentist(id);

    loadDentists();

  };



  return (

    <div style={styles.container}>


      {/* HEADER */}

      <div style={styles.header}>

        <div>

          <h1 style={styles.title}>
            Gestión de Dentistas
          </h1>


          <p style={styles.subtitle}>
            Administración de odontólogos registrados en el sistema
          </p>

        </div>


      </div>



      {/* PENDIENTES */}

      <section>

        <h2 style={styles.sectionTitle}>
          Solicitudes Pendientes
        </h2>


        {
          pendingDentists.length === 0 ?

          (

            <div style={styles.empty}>
              No existen solicitudes pendientes
            </div>

          )

          :

          (

          <div style={styles.grid}>


          {
            pendingDentists.map((dentist)=>(


              <div
                key={dentist.id}
                style={styles.card}
              >


                <div style={styles.avatar}>
                  {
                    dentist.user?.name
                    ?.charAt(0)
                    .toUpperCase()
                  }
                </div>



                <div style={styles.info}>


                  <h3 style={styles.name}>
                    {dentist.user?.name}
                  </h3>


                  <p style={styles.email}>
                    {dentist.user?.email}
                  </p>



                  <div style={styles.details}>

                    <span>
                      {dentist.specialty || "Sin especialidad"}
                    </span>


                    <span>
                      Pendiente
                    </span>


                  </div>


                </div>



                <div style={styles.actions}>


                  <button
                    style={styles.approveButton}
                    onClick={()=>
                      handleApprove(dentist.id)
                    }
                  >
                    Aprobar
                  </button>



                  <button
                    style={styles.rejectButton}
                    onClick={()=>
                      handleReject(dentist.id)
                    }
                  >
                    Rechazar
                  </button>


                </div>


              </div>


            ))
          }


          </div>

          )

        }


      </section>






      {/* APROBADOS */}


      <section>


        <h2 style={styles.sectionTitle}>
          Dentistas Aprobados
        </h2>



        {
          loading ?

          (

            <div style={styles.loading}>
              Cargando dentistas...
            </div>

          )

          :

          approvedDentists.length === 0 ?

          (

            <div style={styles.empty}>
              No existen dentistas aprobados
            </div>

          )

          :

          (

          <div style={styles.grid}>


          {
            approvedDentists.map((dentist)=>(


              <div
                key={dentist.id}
                style={styles.card}
              >



                <div style={styles.avatar}>
                  {
                    dentist.user?.name
                    ?.charAt(0)
                    .toUpperCase()
                  }
                </div>




                <div style={styles.info}>


                  <h3 style={styles.name}>
                    {dentist.user?.name}
                  </h3>


                  <p style={styles.email}>
                    {dentist.user?.email}
                  </p>



                  <div style={styles.details}>

                    <span>
                      {dentist.specialty || "-"}
                    </span>


                    <span>
                      {dentist.yearsExperience || 0} años
                    </span>


                  </div>



                  <div style={styles.license}>

                    Licencia:
                    {" "}
                    {dentist.licenseNumber || "-"}

                  </div>



                </div>



                <span style={styles.statusApproved}>
                  {dentist.approvalStatus}
                </span>



              </div>


            ))
          }


          </div>

          )

        }


      </section>


    </div>

  );

};


export default ManageDentistsPage;





const styles:Record<string,React.CSSProperties> = {


container:{
 display:"flex",
 flexDirection:"column",
 gap:"28px",
 padding:"10px",
 background:"#F8F5F6",
 minHeight:"100vh",
},


header:{
 background:"#FFFFFF",
 borderRadius:"22px",
 padding:"28px 32px",
 border:"1px solid rgba(123,30,58,.12)",
 boxShadow:"0 15px 35px rgba(123,30,58,.10)",
},


title:{
 margin:0,
 fontSize:"30px",
 fontWeight:700,
 color:"#7B1E3A",
},


subtitle:{
 marginTop:"8px",
 color:"#666",
 fontSize:"15px",
},


sectionTitle:{
 color:"#7B1E3A",
 fontSize:"22px",
 marginBottom:"18px",
},


grid:{
 display:"grid",
 gridTemplateColumns:
 "repeat(auto-fit,minmax(260px,1fr))",
 gap:"18px",
},


card:{
 background:"#FFFFFF",
 borderRadius:"18px",
 padding:"18px",
 border:"1px solid rgba(123,30,58,.10)",
 boxShadow:"0 10px 25px rgba(123,30,58,.08)",
 display:"flex",
 flexDirection:"column",
 gap:"12px",
},


avatar:{
 width:"48px",
 height:"48px",
 borderRadius:"50%",
 background:"#7B1E3A",
 color:"#FFFFFF",
 display:"flex",
 alignItems:"center",
 justifyContent:"center",
 fontSize:"18px",
 fontWeight:700,
},


info:{
 display:"flex",
 flexDirection:"column",
 gap:"6px",
},


name:{
 margin:0,
 fontSize:"18px",
 color:"#333",
},


email:{
 margin:0,
 fontSize:"14px",
 color:"#777",
},


details:{
 display:"flex",
 justifyContent:"space-between",
 fontSize:"13px",
 color:"#555",
 marginTop:"8px",
},


license:{
 fontSize:"13px",
 color:"#555",
 marginTop:"8px",
},


actions:{
 display:"flex",
 gap:"10px",
 marginTop:"10px",
},


approveButton:{
 flex:1,
 background:"#7B1E3A",
 color:"#FFF",
 border:"none",
 padding:"10px",
 borderRadius:"10px",
 cursor:"pointer",
 fontWeight:600,
},


rejectButton:{
 flex:1,
 background:"#FFF",
 color:"#D32F2F",
 border:"2px solid #D32F2F",
 padding:"10px",
 borderRadius:"10px",
 cursor:"pointer",
 fontWeight:600,
},


statusApproved:{
 background:"#EAF8EF",
 color:"#16A34A",
 padding:"6px 14px",
 borderRadius:"30px",
 fontSize:"13px",
 fontWeight:600,
 textAlign:"center",
},


loading:{
 color:"#7B1E3A",
},


empty:{
 background:"#FFF",
 padding:"30px",
 borderRadius:"15px",
 textAlign:"center",
 color:"#666",
}


};