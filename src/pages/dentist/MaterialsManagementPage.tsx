import { useEffect, useState } from "react";
import { getMaterials } from "../../services/material.service";
import type { Material } from "../../interfaces/material.interfaces";

import MaterialSearch from "../../components/materials/MaterialSearch";
import MaterialTable from "../../components/materials/MaterialTable";
import MaterialModal from "../../components/materials/MaterialModal";

const MaterialsManagementPage = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [filteredMaterials, setFilteredMaterials] = useState<Material[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // MODAL
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadMaterials();
  }, []);

  useEffect(() => {
    const text = search.toLowerCase();
    const filtered = materials.filter(
      (material) =>
        material.name.toLowerCase().includes(text) ||
        material.category.toLowerCase().includes(text)
    );
    setFilteredMaterials(filtered);
  }, [search, materials]);

  const loadMaterials = async () => {
    try {
      setLoading(true);
      const data = await getMaterials();
      setMaterials(data);
      setFilteredMaterials(data);
    } catch (error) {
      console.error("Error cargando materiales", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Cargando materiales...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Inventario de Materiales</h2>

        <div style={styles.actions}>
          <MaterialSearch value={search} onChange={setSearch} />

          <button style={styles.addButton} onClick={() => setOpen(true)}>
            Nuevo Material
          </button>
        </div>
      </div>

      <MaterialTable materials={filteredMaterials} />

      {filteredMaterials.length === 0 && (
        <div style={styles.empty}>No se encontraron materiales.</div>
      )}

      {open && (
        <MaterialModal
          onClose={() => setOpen(false)}
          onCreated={loadMaterials}
        />
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    background: "#FFF7FA",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
    paddingBottom: "16px",
    borderBottom: "1px solid #e5d7df",
  },

  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 700,
    color: "#1f2937",
  },

  actions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },

  loading: {
    padding: "40px",
    textAlign: "center",
    fontSize: "18px",
    color: "#6b7280",
  },

  empty: {
    textAlign: "center",
    padding: "40px",
    background: "#ffffff",
    borderRadius: "12px",
    border: "1px solid #e5d7df",
    color: "#6b7280",
    fontSize: "16px",
  },

  addButton: {
    background: "#7B1E3A",
    color: "#ffffff",
    border: "none",
    padding: "11px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    transition: "background 0.2s",
  },
};

export default MaterialsManagementPage;