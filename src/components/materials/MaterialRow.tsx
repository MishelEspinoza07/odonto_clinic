import type { Material } from "../../interfaces/material.interfaces";

import StockBadge from "./StockBadge";

interface Props {
  material: Material;
}

const MaterialRow = ({
  material,
}: Props) => {
  return (
    <tr>

      <td>{material.name}</td>

      <td>{material.category}</td>

      <td>{material.quantity}</td>

      <td>{material.minimumStock}</td>

      <td>{material.unit}</td>

      <td>
        <StockBadge
          quantity={material.quantity}
          minimumStock={material.minimumStock}
        />
      </td>

    </tr>
  );
};

export default MaterialRow;