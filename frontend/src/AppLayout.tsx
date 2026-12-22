import { Navbar } from "./components/Navbar";
import { Route, Switch, useLocation } from "wouter";
import { WelcomePage } from "./pages/Welcome";
import { LoginPage } from "./pages/Login";
import { SignupPage } from "./pages/Signup";
import { HomePage } from "./pages/Home";
import { EmployeesPage } from "./pages/Employees";
import { SalesPage } from "./pages/Sales";
import { ProductsPage } from "./pages/Products";
import { UserInfoPage } from "./pages/UserInfo";

export const AppLayout = () => {
  const [location] = useLocation()
  const hideNavbar = ["/", "/login", "/signup"];
  return (
    <>
    {!hideNavbar.includes(location) && <Navbar />}
      <Switch>
        <Route path={"/"} component={WelcomePage} />
        <Route path={"/login"} component={LoginPage} />
        <Route path={"/signup"} component={SignupPage} />
        <Route path={"/home"} component={HomePage} />
        <Route path={"/employees"} component={EmployeesPage} />
        <Route path={"/sales"} component={SalesPage} />
        <Route path={"/products"} component={ProductsPage} />
        <Route path={"/userinfo"} component={UserInfoPage} />
      </Switch>
    </>
  );
};
