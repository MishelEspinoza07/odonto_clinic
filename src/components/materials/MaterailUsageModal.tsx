import { useEffect, useState } from "react";

import {
  getMaterials,
} from "../../services/material.service";

import {
  registerMaterialUsage,
} from "../../services/materialUsage.service";

import type {
  Material,
  MaterialUsageItem,
} from "../../interfaces/material.interfaces";

interface Props {
  appointmentId: number;

  isOpen: boolean;

  onClose: () => void;

  onSuccess?: () => void;
}

const MaterialUsageModal = ({
  appointmentId,
  isOpen,
  onClose,
  onSuccess,
}: Props) => {

  const [materials, setMaterials] = useState<Material[]>([]);

  const [selected, setSelected] = useState<MaterialUsageItem[]>([]);

  const [loading, setLoading] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | CARGAR MATERIALES
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    if (isOpen) {
      loadMaterials();
    }

  }, [isOpen]);

  const loadMaterials = async () => {

    try {

      const data = await getMaterials();

      setMaterials(data);

    } catch (error) {

      console.error(error);

    }

  };

  /*
  |--------------------------------------------------------------------------
  | AGREGAR MATERIAL
  |--------------------------------------------------------------------------
  */

  const addMaterial = (materialId: number) => {

    const exists = selected.find(
      (m) => m.materialId === materialId
    );

    if (exists) return;

    setSelected([
      ...selected,
      {
        materialId,
        quantity: 1,
      },
    ]);

  };

  /*
  |--------------------------------------------------------------------------
  | CAMBIAR CANTIDAD
  |--------------------------------------------------------------------------
  */

  const changeQuantity = (
    materialId: number,
    quantity: number
  ) => {

    setSelected(
      selected.map((m) =>
        m.materialId === materialId
          ? { ...m, quantity }
          : m
      )
    );

  };

  /*
  |--------------------------------------------------------------------------
  | ENVIAR
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async () => {

    try {

      setLoading(true);

      await registerMaterialUsage(
        appointmentId,
        selected
      );

      alert("Materiales registrados");

      setSelected([]);

      onSuccess?.();

      onClose();

    } catch (error) {

      console.error(error);

      alert("Error registrando materiales");

    } finally {

      setLoading(false);

    }

  };

  if (!isOpen) return null;

  return (

    <div style={styles.overlay}>

      <div style={styles.modal}>

        <h3>🧪 Uso de Materiales</h3>

        {/* LISTA DE MATERIALES */}

        <div style={styles.list}>

          {materials.map((m) => (
            <div key={m.id} style={styles.item}>

              <span>
                {m.name} ({m.quantity})
              </span>

              <button
                onClick={() => addMaterial(m.id)}
                style={styles.addBtn}
              >
                Agregar
              </button>

            </div>
          ))}

        </div>

        {/* SELECCIONADOS */}

        <h4>Seleccionados</h4>

        {selected.map((m) => (
          <div key={m.materialId} style={styles.selectedItem}>

            <span>ID: {m.materialId}</span>

            <input
              type="number"
              min={1}
              value={m.quantity}
              onChange={(e) =>
                changeQuantity(
                  m.materialId,
                  Number(e.target.value)
                )
              }
              style={styles.input}
            />

          </div>
        ))}

        {/* ACCIONES */}

        <div style={styles.actions}>

          <button onClick={onClose}>
            Cancelar
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={styles.saveBtn}
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>

        </div>

      </div>

    </div>

  );

};

const styles: Record<string, React.CSSProperties> = {

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "500px",
    maxHeight: "80vh",
    overflowY: "auto",
  },

  list: {
    marginBottom: "15px",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px",
    borderBottom: "1px solid #ddd",
  },

  selectedItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
  },

  input: {
    width: "80px",
    padding: "5px",
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "15px",
  },

  addBtn: {
    padding: "5px 10px",
    cursor: "pointer",
  },

  saveBtn: {
    background: "var(--primary)",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default MaterialUsageModal;