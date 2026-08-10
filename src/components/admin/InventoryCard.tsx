import type { Material } from "../../interfaces/material.interfaces";

interface Props {
  item: Material;
  onDelete: () => void;
  onUpdateStock: () => void;
}

const InventoryCard = ({
  item,
  onDelete,
  onUpdateStock,
}: Props) => {

  const getStatus = () => {
    if (item.quantity === 0) {
      return {
        text: "SIN STOCK",
        color: "#DC2626",
      };
    }

    if (item.quantity < item.minimumStock) {
      return {
        text: "BAJO STOCK",
        color: "#D97706",
      };
    }

    return null;
  };


  const status = getStatus();


  return (
    <div style={styles.card}>

      {/* HEADER */}

      <div style={styles.header}>

        <div style={styles.icon}>
          📦
        </div>


        <div>

          <h3 style={styles.title}>
            {item.name}
          </h3>


          <span style={styles.category}>
            {item.category}
          </span>

        </div>

      </div>



      {/* INFO */}

      <div style={styles.info}>


        <div style={styles.row}>

          <span>
            Cantidad actual
          </span>


          <strong>
            {item.quantity}
          </strong>

        </div>



        <div style={styles.row}>

          <span>
            Stock mínimo
          </span>


          <strong>
            {item.minimumStock}
          </strong>

        </div>


      </div>



      {/* STATUS */}

      {status && (

        <div
          style={{
            ...styles.status,
            background: status.color,
          }}
        >

          {status.text}

        </div>

      )}




      {/* ACTUALIZAR STOCK */}

      <button
        style={styles.stockButton}
        onClick={onUpdateStock}
      >

        Actualizar Stock

      </button>




      {/* ELIMINAR */}

      <button
        style={styles.deleteButton}
        onClick={onDelete}
      >

        Eliminar

      </button>


    </div>
  );
};


export default InventoryCard;



const styles: Record<string, React.CSSProperties> = {


  card:{
    background:"#FFFFFF",
    borderRadius:"18px",
    padding:"20px",
    border:"1px solid rgba(123,30,58,.12)",
    boxShadow:"0 8px 22px rgba(123,30,58,.08)",
    display:"flex",
    flexDirection:"column",
    gap:"18px",
  },


  header:{
    display:"flex",
    gap:"15px",
    alignItems:"center",
  },


  icon:{
    width:"50px",
    height:"50px",
    borderRadius:"12px",
    background:"#7B1E3A",
    color:"#FFF",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    fontSize:"22px",
  },


  title:{
    margin:0,
    color:"#333",
    fontSize:"18px",
  },


  category:{
    color:"#7B1E3A",
    fontSize:"13px",
  },


  info:{
    display:"flex",
    flexDirection:"column",
    gap:"10px",
  },


  row:{
    display:"flex",
    justifyContent:"space-between",
    borderBottom:"1px dashed #EEE",
    paddingBottom:"8px",
    color:"#555",
    fontSize:"14px",
  },


  status:{
    alignSelf:"flex-start",
    color:"#FFF",
    padding:"7px 14px",
    borderRadius:"30px",
    fontWeight:700,
    fontSize:"12px",
  },


  stockButton:{
    border:"none",
    background:"#15803D",
    color:"#FFF",
    padding:"11px",
    borderRadius:"10px",
    cursor:"pointer",
    fontWeight:600,
  },


  deleteButton:{
    border:"none",
    background:"#7B1E3A",
    color:"#FFF",
    padding:"10px",
    borderRadius:"10px",
    cursor:"pointer",
    fontWeight:600,
  },


};