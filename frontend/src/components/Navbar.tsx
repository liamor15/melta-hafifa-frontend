import { Link } from "wouter";

export const Navbar = () => {
  return (
    <nav style={{  display: "flex", justifyContent: "space-between"}}>
      <Link to={"/home"}>Home</Link>
      <Link to={'/employees'}>Employees</Link>
      <Link to={'/sales'}>sales</Link>
      <Link to={'/products'}>products</Link>
      <Link to={'/userinfo'}>user info</Link>
    </nav>
  );
};
