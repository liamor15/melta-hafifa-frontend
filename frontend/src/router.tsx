import { createBrowserRouter } from "react-router";
import { AppLayout } from "./components/AppLayout";
import { Home } from "./pages/Home";
import { Employees } from "./pages/Employees";
import { Products } from "./pages/Products";
import { Sales } from "./pages/Sales";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/employees",
        element: <Employees />,
      },
      {
        path: "/sales",
        element: <Sales />
      }, 
      {
        path: "/products",
        element: <Products />
      }
    ],
  },
]);
