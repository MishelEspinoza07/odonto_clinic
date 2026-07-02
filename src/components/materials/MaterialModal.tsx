import { useState } from "react";
import { createMaterial } from "../../services/material.service";

interface Props {
  onClose: () => void;
  onCreated: () => void;
}

const MaterialModal = ({ onClose, onCreated }: Props) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    quantity: 0,
    minimumStock: 0,
    unit: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "quantity" ||
        e.target.name === "minimumStock"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!form.name || !form.category || !form.unit) {
      alert("Completa los campos obligatorios");
      return;
    }

    try {
      setLoading(true);

      await createMaterial({
        ...form,
        quantity: Number(form.quantity),
        minimumStock: Number(form.minimumStock),
      });

      onCreated();
      onClose();
    } catch (err: any) {
      console.error(err?.response?.data || err);
      alert(
        err?.response?.data?.message ||
          "Error creando material"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>
            Nuevo Material
          </h2>

          <button
            style={styles.closeBtn}
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <p style={styles.subtitle}>
          Registra un nuevo material para el
          inventario.
        </p>

        <form
          onSubmit={handleSubmit}
          style={styles.form}
        >
          <div style={styles.grid}>
            <div style={styles.field}>
              <label style={styles.label}>
                Nombre *
              </label>

              <input
                style={styles.input}
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Categoría *
              </label>

              <input
                style={styles.input}
                name="category"
                value={form.category}
                onChange={handleChange}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Unidad *
              </label>

              <input
                style={styles.input}
                name="unit"
                placeholder="ml, mg, cajas..."
                value={form.unit}
                onChange={handleChange}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Cantidad
              </label>

              <input
                style={styles.input}
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Stock mínimo
              </label>

              <input
                style={styles.input}
                type="number"
                name="minimumStock"
                value={form.minimumStock}
                onChange={handleChange}
              />
            </div>

            <div
              style={{
                ...styles.field,
                gridColumn: "1 / -1",
              }}
            >
              <label style={styles.label}>
                Descripción
              </label>

              <input
                style={styles.input}
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.cancelBtn}
              onClick={onClose}
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={loading}
              style={styles.saveBtn}
            >
              {loading
                ? "Guardando..."
                : "Crear material"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaterialModal;

const styles: Record<
  string,
  React.CSSProperties
> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
    backdropFilter: "blur(4px)",
  },

  modal: {
    width: "650px",
    maxWidth: "95%",
    background: "#FFFFFF",
    borderRadius: "20px",
    border: "1px solid #F2DDE5",
    boxShadow: "0 18px 45px rgba(0,0,0,.15)",
    padding: "30px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  title: {
    margin: 0,
    color: "#7B1E3A",
    fontSize: "26px",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: 0,
    marginBottom: "25px",
    color: "#666",
    fontSize: "14px",
  },

  closeBtn: {
    background: "transparent",
    border: "none",
    fontSize: "22px",
    cursor: "pointer",
    color: "#7B1E3A",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(2, minmax(220px,1fr))",
    gap: "18px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    color: "#7B1E3A",
    fontWeight: 600,
    fontSize: "14px",
  },

  input: {
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #E4C9D4",
    outline: "none",
    fontSize: "14px",
    background: "#FFF7FA",
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
  },

  cancelBtn: {
    padding: "12px 18px",
    background: "#FFFFFF",
    color: "#7B1E3A",
    border: "1px solid #7B1E3A",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },

  saveBtn: {
    padding: "12px 22px",
    background: "#7B1E3A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow:
      "0 8px 18px rgba(123,30,58,.20)",
  },
};