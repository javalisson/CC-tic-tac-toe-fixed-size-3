import React from "react";
import { CellValue } from "../utils/game";

interface CellProps {
  value: CellValue;
  onClick: () => void;
}

export const Cell: React.FC<CellProps> = ({ value, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        width: "60px",
        height: "60px",
        fontSize: "24px",
        cursor: "pointer",
      }}
      disabled={!!value}
    >
      {value}
    </button>
  );
};
