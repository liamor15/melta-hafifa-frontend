import { useNavigate } from "react-router";

export const LoginPage = () => {
  const navigate = useNavigate();
  return (
    <>
      <h1> Login page </h1>
      <button onClick={() => navigate("/home")}> Login </button>
    </>
  );
};
