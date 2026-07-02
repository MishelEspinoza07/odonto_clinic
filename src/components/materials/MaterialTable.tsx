import type { Material } from "../../interfaces/material.interfaces";

import MaterialRow from "./MaterialRow";

interface Props {
  materials: Material[];
}

const MaterialTable = ({
  materials,
}: Props) => {
  return (
    <table style={styles.table}>

      <thead>

        <tr>

          <th>Material</th>

          <th>Categoría</th>

          <th>Stock</th>

          <th>Mínimo</th>

          <th>Unidad</th>

          <th>Estado</th>

        </tr>

      </thead>

      <tbody>

        {materials.map((material) => (
          <MaterialRow
            key={material.id}
            material={material}
          />
        ))}

      </tbody>

    </table>
  );
};

const styles: Record<string, React.CSSProperties> = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};

export default MaterialTable;