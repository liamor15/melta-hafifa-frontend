import { Table } from "../components/Table";
import { useUser } from "../hooks/userHook";


export const UserInfoPage = () => {
    const { currUser } = useUser()
    console.log(currUser)

  const colData = [
    { field: "username", headerName: "user name", filter: true },
    { field: "firstname", headerName: "First Name", filter: true },
    { field: "lastname", headerName: "Last Name", filter: true },
    { field: "age", headerName: "Age", filter: true },
    { field: "birthdate", headerName: "Birth Date", filter: true },
  ];

  return <Table rowData={[currUser]} colData={colData} />;
};
