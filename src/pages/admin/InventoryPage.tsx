import { useEffect, useState } from "react";
import InventoryCard from "../../components/admin/InventoryCard";
import type { Material } from "../../interfaces/material.interfaces";
import {
  getInventory,
  deleteInventoryItem,
} from "../../services/inventory.service";

const InventoryPage = () => {
  const [items, setItems] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal actualizar stock
  const [showStockModal, setShowStockModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Material | null>(null);
  const [newStock, setNewStock] = useState<number>(0);

  // Modal crear material
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [newMaterial, setNewMaterial] = useState({
    name: "",
    category: "",
    quantity: 0,
    minStock: 0,
  });


  useEffect(() => {
    loadInventory();
  }, []);


  const loadInventory = async () => {
    try {
      const data = await getInventory();
      setItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "¿Desea eliminar este material?"
    );

    if (!confirmDelete) return;

    await deleteInventoryItem(id);

    setItems((prev) =>
      prev.filter((x) => x.id !== id)
    );
  };


  // Abrir modal stock
  const handleOpenStockModal = (item: Material) => {
    setSelectedItem(item);
    setNewStock(item.quantity);
    setShowStockModal(true);
  };


  // Guardar stock
  const handleSaveStock = () => {
    if (!selectedItem) return;


    setItems((prev) =>
      prev.map((material) =>
        material.id === selectedItem.id
          ? {
              ...material,
              quantity: newStock,
            }
          : material
      )
    );


    setShowStockModal(false);
  };


  // Crear material
  const handleCreateMaterial = () => {

    if (!newMaterial.name || !newMaterial.category) {
      alert("Complete los campos obligatorios");
      return;
    }


    const material: Material = {
      id: Date.now(),
      name: newMaterial.name,
      category: newMaterial.category,
      quantity: newMaterial.quantity,
      minStock: newMaterial.minStock,
    };


    setItems((prev) => [
      ...prev,
      material,
    ]);


    setNewMaterial({
      name: "",
      category: "",
      quantity: 0,
      minStock: 0,
    });


    setShowCreateModal(false);
  };


  const handleEdit = (item: Material) => {
    console.log("Editar", item);
  };


  return (
    <div style={styles.container}>


      <div style={styles.header}>

        <div>

          <h1 style={styles.title}>
            Inventario de Materiales
          </h1>

          <p style={styles.subtitle}>
            Gestión de insumos y materiales dentales
          </p>

        </div>


        <button
          style={styles.newButton}
          onClick={() =>
            setShowCreateModal(true)
          }
        >
          + Nuevo Material
        </button>


      </div>



      {loading ? (

        <div style={styles.loading}>
          Cargando inventario...
        </div>

      ) : (

        <>

          <div style={styles.grid}>

            {items.map((item) => (

              <InventoryCard
                key={item.id}
                item={item}
                onDelete={() =>
                  handleDelete(item.id)
                }
                onEdit={() =>
                  handleEdit(item)
                }
                onUpdateStock={() =>
                  handleOpenStockModal(item)
                }
              />

            ))}

          </div>


          {items.length === 0 && (

            <div style={styles.empty}>
              No existen materiales registrados.
            </div>

          )}

        </>

      )}




      {/* MODAL CREAR MATERIAL */}

      {showCreateModal && (

        <div style={styles.overlay}>

          <div style={styles.modal}>


            <h2 style={styles.modalTitle}>
              Nuevo Material
            </h2>


            <div style={styles.field}>

              <label>
                Nombre del material
              </label>

              <input
                style={styles.input}
                value={newMaterial.name}
                onChange={(e)=>
                  setNewMaterial({
                    ...newMaterial,
                    name:e.target.value
                  })
                }
              />

            </div>



            <div style={styles.field}>

              <label>
                Categoría
              </label>

              <input
                style={styles.input}
                value={newMaterial.category}
                onChange={(e)=>
                  setNewMaterial({
                    ...newMaterial,
                    category:e.target.value
                  })
                }
              />

            </div>



            <div style={styles.field}>

              <label>
                Cantidad inicial
              </label>

              <input
                type="number"
                min={0}
                style={styles.input}
                value={newMaterial.quantity}
                onChange={(e)=>
                  setNewMaterial({
                    ...newMaterial,
                    quantity:Number(e.target.value)
                  })
                }
              />

            </div>



            <div style={styles.field}>

              <label>
                Stock mínimo
              </label>

              <input
                type="number"
                min={0}
                style={styles.input}
                value={newMaterial.minStock}
                onChange={(e)=>
                  setNewMaterial({
                    ...newMaterial,
                    minStock:Number(e.target.value)
                  })
                }
              />

            </div>



            <div style={styles.modalButtons}>


              <button
                style={styles.cancelButton}
                onClick={() =>
                  setShowCreateModal(false)
                }
              >
                Cancelar
              </button>



              <button
                style={styles.saveButton}
                onClick={handleCreateMaterial}
              >
                Guardar
              </button>


            </div>


          </div>

        </div>

      )}






      {/* MODAL ACTUALIZAR STOCK */}

      {showStockModal && selectedItem && (

        <div style={styles.overlay}>

          <div style={styles.modal}>


            <h2 style={styles.modalTitle}>
              Actualizar Stock
            </h2>



            <div style={styles.field}>

              <label>
                Material
              </label>

              <input
                disabled
                value={selectedItem.name}
                style={styles.input}
              />

            </div>



            <div style={styles.field}>

              <label>
                Stock actual
              </label>

              <input
                disabled
                value={selectedItem.quantity}
                style={styles.input}
              />

            </div>



            <div style={styles.field}>

              <label>
                Nuevo stock
              </label>

              <input
                type="number"
                min={0}
                value={newStock}
                onChange={(e)=>
                  setNewStock(
                    Number(e.target.value)
                  )
                }
                style={styles.input}
              />

            </div>



            <div style={styles.modalButtons}>


              <button
                style={styles.cancelButton}
                onClick={() =>
                  setShowStockModal(false)
                }
              >
                Cancelar
              </button>


              <button
                style={styles.saveButton}
                onClick={handleSaveStock}
              >
                Guardar
              </button>


            </div>


          </div>

        </div>

      )}


    </div>
  );
};


export default InventoryPage;



const styles: Record<string, React.CSSProperties> = {

  container:{
    display:"flex",
    flexDirection:"column",
    gap:"25px",
    padding:"15px",
    background:"#F8F5F6",
    minHeight:"100vh",
  },


  header:{
    background:"#FFF",
    padding:"25px",
    borderRadius:"18px",
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    boxShadow:"0 8px 20px rgba(123,30,58,.08)",
  },


  title:{
    margin:0,
    color:"#7B1E3A",
    fontSize:"30px",
  },


  subtitle:{
    marginTop:5,
    color:"#666",
  },


  newButton:{
    background:"#7B1E3A",
    color:"#FFF",
    border:"none",
    padding:"12px 22px",
    borderRadius:"10px",
    cursor:"pointer",
    fontWeight:600,
  },


  loading:{
    color:"#7B1E3A",
  },


  grid:{
    display:"grid",
    gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",
    gap:"20px",
  },


  empty:{
    background:"#FFF",
    padding:"30px",
    textAlign:"center",
    borderRadius:"15px",
  },


  overlay:{
    position:"fixed",
    top:0,
    left:0,
    width:"100%",
    height:"100%",
    background:"rgba(0,0,0,.45)",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    zIndex:999,
  },


  modal:{
    width:"420px",
    background:"#FFF",
    borderRadius:"18px",
    padding:"30px",
  },


  modalTitle:{
    marginTop:0,
    color:"#7B1E3A",
  },


  field:{
    display:"flex",
    flexDirection:"column",
    marginBottom:"18px",
    gap:"8px",
  },


  input:{
    padding:"12px",
    borderRadius:"8px",
    border:"1px solid #DDD",
    fontSize:"15px",
  },


  modalButtons:{
    display:"flex",
    justifyContent:"flex-end",
    gap:"10px",
  },


  cancelButton:{
    background:"#DDD",
    border:"none",
    padding:"10px 18px",
    borderRadius:"8px",
    cursor:"pointer",
  },


  saveButton:{
    background:"#7B1E3A",
    color:"#FFF",
    border:"none",
    padding:"10px 18px",
    borderRadius:"8px",
    cursor:"pointer",
  },

};