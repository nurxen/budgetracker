// src/BudgetItems.tsx
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { Button } from "@mui/material";
import type { BudgetItem } from "./types";


type BudgetItemsProps = {
  items: BudgetItem[];
  handleDelete: (row: number) => void;
};

function BudgetItems({ items, handleDelete }: BudgetItemsProps) {
  // Definir columnas de la DataGrid
  const columns: GridColDef[] = [
    { field: "description", headerName: "Description", flex: 1 },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
      renderCell: (params) => (
      <span style={{ color: params.value! < 0 ? "red" : "green" }}>
        {params.value}
      </span>
    ),
    },
    { field: "type", headerName: "Type", flex: 1 },
    { field: "date", headerName: "Date", flex: 1 },
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Button
          variant="outlined"
          color="error"
          onClick={() => handleDelete(params.row.id)}
        >
          Delete
        </Button>
      ),
    },
  ];

  // Mapear items con id requerido por DataGrid
  const rows = items.map((item, index) => ({
    id: index,
    ...item,
  }));

  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5, 10]}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
        checkboxSelection={false}
        disableRowSelectionOnClick
      />
    </div>
  );
}

export default BudgetItems;
