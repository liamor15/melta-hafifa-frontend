import { createBrowserRouter } from "react-router";
import { AppLayout } from "./AppLayout";
import { HomePage } from "./pages/Home";
import { EmployeesPage } from "./pages/Employees";
import { ProductsPage } from "./pages/Products";
import { SalesPage } from "./pages/Sales";
import { LoginPage } from "./pages/Login";
import { SignupPage } from "./pages/Signup";
import { WelcomePage } from "./pages/Welcome";

export const router = createBrowserRouter([
  {path: "/", element: <WelcomePage />},
  { path: "/login", element: <LoginPage/> },
  { path: "/signup", element: <SignupPage /> },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/home",
        element: <HomePage />,
      },
      {
        path: "/employees",
        element: <EmployeesPage />,
      },
      {
        path: "/sales",
        element: <SalesPage />,
      },
      {
        path: "/products",
        element: <ProductsPage />,
      },
    ],
  },
]);
