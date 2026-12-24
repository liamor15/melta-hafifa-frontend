import { FC, useState } from "react";
import { AgGridReact } from 'ag-grid-react';

interface tableProps {
  rowData: any[];
  colData: any[];
}
export const Table: FC<tableProps> = ({ rowData, colData }) => {

    const [row] = useState(rowData);
  const [columnDefs] = useState(colData);

  return (
    <div className="ag-theme-alpine" style={{ height: "100vh", width: "100vw", marginTop: "70px" }}>
      <AgGridReact rowData={row} columnDefs={columnDefs} />
    </div>
  );
};
