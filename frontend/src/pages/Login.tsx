import { useNavigate } from "react-router";

export const Login = () => {
  const navigate = useNavigate();
  return (
    <>
      <h1> Login page </h1>
      <button onClick={() => navigate("/signup")}> Signup </button>

      <button onClick={() => navigate("/home")}> Login </button>
    </>
  );
};
