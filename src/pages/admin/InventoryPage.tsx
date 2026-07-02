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

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const data = await getInventory();
      setItems(data);
    } catch (error) {
      console.error("Error cargando inventory", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("¿Eliminar material?");
    if (!confirmDelete) return;

    await deleteInventoryItem(id);
    loadInventory();
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Inventario de Materiales
          </h1>

          <p style={styles.subtitle}>
            Gestión de insumos y materiales dentales del sistema
          </p>
        </div>
      </div>

      {/* LOADING */}
      {loading ? (
        <div style={styles.loading}>
          Cargando inventario...
        </div>
      ) : (
        <>
          {/* GRID */}
          <div style={styles.grid}>
            {items.map((item) => (
              <div
                key={item.id}
                style={styles.cardWrapper}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-4px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <InventoryCard
                  item={item}
                  onDelete={() => handleDelete(item.id)}
                />
              </div>
            ))}
          </div>

          {/* EMPTY STATE */}
          {items.length === 0 && (
            <div style={styles.empty}>
              No hay materiales registrados en el inventario
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default InventoryPage;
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

  loading: {
    padding: "20px",
    color: "#7B1E3A",
    fontWeight: 500,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "18px",
  },

  cardWrapper: {
    transition: "all .25s ease",
  },

  empty: {
    padding: "28px",
    textAlign: "center",
    background: "#FFFFFF",
    borderRadius: "18px",
    border: "1px solid rgba(123,30,58,.12)",
    color: "#7B1E3A",
    fontWeight: 500,
  },
};