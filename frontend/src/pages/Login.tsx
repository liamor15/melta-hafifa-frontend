import { useLocation } from "wouter";

export const LoginPage = () => {
  const [, navigate] = useLocation();
  return (
    <>
      <h1> Login page </h1>
      <button onClick={() => navigate("/home")}> Login </button>
    </>
  );
};
