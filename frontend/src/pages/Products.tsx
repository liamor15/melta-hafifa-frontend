import { Table } from "../components/Table";
import products from "../hard coded data/products.json"


export const ProductsPage = () => {

  const colData = [
    { field: "id", headerName: "Id", filter: true },
    { field: "name", headerName: "Name", filter: true },
    { field: "category", headerName: "Category", filter: true },
    { field: "description", headerName: "Description", filter: true },
    { field: "price", headerName: "Price", filter: true },
    { field: "cost", headerName: "Cost", filter: true },
    { field: "stock", headerName: "Stock", filter: true },
    { field: "available", headerName: "Available", filter: true },
  ];

  return <Table rowData={products} colData={colData} />;
};
