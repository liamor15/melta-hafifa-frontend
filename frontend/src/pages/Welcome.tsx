import { Button } from "@mui/material";
import { useLocation } from "wouter";

export const WelcomePage = () => {
  const [, navigate] = useLocation();

  return (
    <>
    <h1>Welcome to the store app</h1>
      <Button onClick={() => navigate("/signup")}> Signup </Button>
      <Button onClick={() => navigate("/login")}> Login </Button>
    </>
  );
};
