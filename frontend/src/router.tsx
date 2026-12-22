import { createBrowserRouter } from "react-router";
import { AppLayout } from "./AppLayout";
import { Home } from "./pages/Home";
import { Employees } from "./pages/Employees";
import { Products } from "./pages/Products";
import { Sales } from "./pages/Sales";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { WelcomePage } from "./pages/Welcome";

export const router = createBrowserRouter([
  {path: "/", element: <WelcomePage />},
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/employees",
        element: <Employees />,
      },
      {
        path: "/sales",
        element: <Sales />,
      },
      {
        path: "/products",
        element: <Products />,
      },
    ],
  },
]);
