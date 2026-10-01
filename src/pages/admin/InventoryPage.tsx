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
    minimumStock: 0,
  });

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const data = await getInventory();
      setItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("¿Desea eliminar este material?");
    if (!confirmDelete) return;

    try {
      await deleteInventoryItem(id);
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el material");
    }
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
          ? { ...material, quantity: newStock }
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
      minimumStock: newMaterial.minimumStock,
    };

    setItems((prev) => [...prev, material]);

    setNewMaterial({
      name: "",
      category: "",
      quantity: 0,
      minimumStock: 0,
    });

    setShowCreateModal(false);
  };

  const stockDifference = selectedItem ? newStock - selectedItem.quantity : 0;

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Inventario de Materiales</h1>
          <p style={styles.subtitle}>
            Gestión de insumos y materiales dentales.
          </p>
        </div>

        <button
          type="button"
          style={styles.newButton}
          onClick={() => setShowCreateModal(true)}
        >
          + Nuevo material
        </button>
      </div>

      {loading ? (
        <div style={styles.loading}>Cargando inventario...</div>
      ) : (
        <>
          <div style={styles.grid}>
            {items.map((item) => (
              <InventoryCard
                key={item.id}
                item={item}
                onDelete={() => handleDelete(item.id)}
                onUpdateStock={() => handleOpenStockModal(item)}
              />
            ))}
          </div>

          {items.length === 0 && (
            <div style={styles.empty}>
              <p style={styles.emptyTitle}>
                No existen materiales registrados.
              </p>
              <p style={styles.emptyText}>
                Agrega tu primer material para empezar a llevar el control
                del inventario.
              </p>
            </div>
          )}
        </>
      )}

      {/* MODAL CREAR MATERIAL */}
      {showCreateModal && (
        <div style={styles.overlay} onClick={() => setShowCreateModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>Nuevo material</h2>
                <p style={styles.modalSubtitle}>
                  Registra un nuevo insumo en el inventario.
                </p>
              </div>
              <button
                type="button"
                style={styles.modalCloseBtn}
                onClick={() => setShowCreateModal(false)}
                aria-label="Cerrar"
              >
                x
              </button>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Nombre del material</label>
              <input
                style={styles.input}
                placeholder="Ej. Guantes de nitrilo"
                value={newMaterial.name}
                onChange={(e) =>
                  setNewMaterial({ ...newMaterial, name: e.target.value })
                }
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Categoría</label>
              <input
                style={styles.input}
                placeholder="Ej. Insumos de protección"
                value={newMaterial.category}
                onChange={(e) =>
                  setNewMaterial({ ...newMaterial, category: e.target.value })
                }
              />
            </div>

            <div style={styles.stockRow}>
              <div style={styles.field}>
                <label style={styles.label}>Cantidad inicial</label>
                <input
                  type="number"
                  min={0}
                  style={styles.input}
                  value={newMaterial.quantity}
                  onChange={(e) =>
                    setNewMaterial({
                      ...newMaterial,
                      quantity: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Stock mínimo</label>
                <input
                  type="number"
                  min={0}
                  style={styles.input}
                  value={newMaterial.minimumStock}
                  onChange={(e) =>
                    setNewMaterial({
                      ...newMaterial,
                      minimumStock: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            <div style={styles.modalButtons}>
              <button
                type="button"
                style={styles.cancelButton}
                onClick={() => setShowCreateModal(false)}
              >
                Cancelar
              </button>

              <button
                type="button"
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
        <div style={styles.overlay} onClick={() => setShowStockModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>Actualizar stock</h2>
                <p style={styles.modalSubtitle}>
                  Ajusta la cantidad disponible de este material.
                </p>
              </div>
              <button
                type="button"
                style={styles.modalCloseBtn}
                onClick={() => setShowStockModal(false)}
                aria-label="Cerrar"
              >
                x
              </button>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Material</label>
              <input
                disabled
                value={selectedItem.name}
                style={styles.inputDisabled}
              />
            </div>

            <div style={styles.stockRow}>
              <div style={styles.field}>
                <label style={styles.label}>Stock actual</label>
                <input
                  disabled
                  value={selectedItem.quantity}
                  style={styles.inputDisabled}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Nuevo stock</label>
                <input
                  type="number"
                  min={0}
                  value={newStock}
                  onChange={(e) => setNewStock(Number(e.target.value))}
                  style={styles.input}
                />
              </div>
            </div>

            {stockDifference !== 0 && (
              <p
                style={{
                  ...styles.stockDeltaNote,
                  color: stockDifference > 0 ? "#15803D" : "#B91C1C",
                  background: stockDifference > 0 ? "#EAF7EE" : "#FDECEC",
                  borderColor: stockDifference > 0 ? "#CDEBD6" : "#F3C7C7",
                }}
              >
                {stockDifference > 0
                  ? `Se sumarán ${stockDifference} unidades.`
                  : `Se restarán ${Math.abs(stockDifference)} unidades.`}
              </p>
            )}

            <div style={styles.modalButtons}>
              <button
                type="button"
                style={styles.cancelButton}
                onClick={() => setShowStockModal(false)}
              >
                Cancelar
              </button>

              <button
                type="button"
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
  page: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  header: {
    background: "#FFFFFF",
    padding: "28px 32px",
    borderRadius: "22px",
    border: "1px solid rgba(123,30,58,.12)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
    boxShadow: "0 15px 35px rgba(123,30,58,.10)",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "28px",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "8px",
    color: "#666",
    fontSize: "14px",
  },

  newButton: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    padding: "12px 22px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "13.5px",
    boxShadow: "0 10px 20px rgba(123,30,58,.22)",
    whiteSpace: "nowrap",
  },

  loading: {
    background: "#FFFFFF",
    color: "#7B1E3A",
    padding: "40px 20px",
    textAlign: "center",
    borderRadius: "18px",
    border: "1px solid #F2DDE5",
    fontWeight: 500,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
    gap: "20px",
  },

  empty: {
    background: "#FFFFFF",
    padding: "50px 20px",
    textAlign: "center",
    borderRadius: "18px",
    border: "1px dashed rgba(123,30,58,.25)",
  },

  emptyTitle: {
    margin: 0,
    color: "#7B1E3A",
    fontWeight: 700,
    fontSize: "15px",
  },

  emptyText: {
    margin: "6px 0 0",
    color: "#B98498",
    fontSize: "13px",
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(58,14,29,.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
    padding: "20px",
  },

  modal: {
    width: "440px",
    maxWidth: "100%",
    background: "#FFFFFF",
    borderRadius: "20px",
    padding: "26px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    boxShadow: "0 25px 60px rgba(0,0,0,.3)",
  },

  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "10px",
  },

  modalTitle: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "19px",
    fontWeight: 700,
  },

  modalSubtitle: {
    margin: "6px 0 0",
    color: "#888",
    fontSize: "12.5px",
    lineHeight: 1.4,
  },

  modalCloseBtn: {
    background: "#F6E9ED",
    color: "#7B1E3A",
    border: "none",
    borderRadius: "8px",
    width: "28px",
    height: "28px",
    minWidth: "28px",
    cursor: "pointer",
    fontWeight: 700,
  },

  stockRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    color: "#7B1E3A",
    fontWeight: 600,
    fontSize: "12.5px",
  },

  input: {
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #E6D6DA",
    fontSize: "14px",
    outline: "none",
    background: "#FFF7FA",
    boxSizing: "border-box",
  },

  inputDisabled: {
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #EDEDED",
    fontSize: "14px",
    outline: "none",
    background: "#F7F7F7",
    color: "#888",
    boxSizing: "border-box",
  },

  stockDeltaNote: {
    margin: 0,
    fontSize: "12.5px",
    fontWeight: 600,
    border: "1px solid",
    borderRadius: "10px",
    padding: "9px 12px",
  },

  modalButtons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    borderTop: "1px solid #F5EDEF",
    paddingTop: "16px",
  },

  cancelButton: {
    background: "#FFFFFF",
    color: "#7B1E3A",
    border: "1px solid #E6D6DA",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "13.5px",
  },

  saveButton: {
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "13.5px",
  },
};
