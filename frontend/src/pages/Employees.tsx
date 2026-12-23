import { Table } from "../components/Table"
import employees from "../hard coded data/employees.json"

export const EmployeesPage = () => {
    const colData = 
    
    [{ field: "id", headerName: "Id", filter: true },
    { field: "firstName", headerName: "First Name", filter: true },
    { field: "lastName", headerName: "Last Name", filter: true },
    { field: "email", headerName: "Email", filter: true },
    { field: "role", headerName: "Role", filter: true },
    { field: "department", headerName: "Department", filter: true },
    { field: "phone", headerName: "Phone", filter: true },
    { field: "hireDate", headerName: "Hire Date", filter: true },
    { field: "active", headerName: "Active", filter: true }]

    
    return (
        <Table rowData={employees} colData={colData}/>
    )
}