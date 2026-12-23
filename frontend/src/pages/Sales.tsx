import { Table } from "../components/Table";
import sales from "../hard coded data/sales.json";

export const SalesPage = () => {
  const colData = [
    { field: "id", headerName: "Order Id", filter: true },
    { field: "date", headerName: "Date", filter: true },
    { field: "employeeId", headerName: "Employee Id", filter: true },
    {field: "items", headerName: "Items", filter: true },
    { field: "discount", headerName: "DIscount", filter: true },
    { field: "paymentMethod", headerName: "Payment Method", filter: true },
    { field: "status", headerName: "Status", filter: true },
  ];

  return <Table rowData={sales} colData={colData} />;
};
