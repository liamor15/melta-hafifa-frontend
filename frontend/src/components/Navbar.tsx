import { NavLink } from "react-router";

export const Navbar = () => {
  return (
    <nav style={{  display: "flex", justifyContent: "space-between"}}>
      <NavLink to={"/"}>Home</NavLink>
      <NavLink to={'/employees'}>Employees</NavLink>
      <NavLink to={'/sales'}>sales</NavLink>
      <NavLink to={'/products'}>products</NavLink>
    </nav>
  );
};
