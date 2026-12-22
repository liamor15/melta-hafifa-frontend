import { useLocation } from "wouter";

export const WelcomePage = () => {
  const [, navigate] = useLocation();

  return (
    <>
    <h1>Welcome to the app</h1>
      <button onClick={() => navigate("/signup")}> Signup </button>
      <button onClick={() => navigate("/login")}> Login </button>
    </>
  );
};
