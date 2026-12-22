import { useLocation } from "wouter";

export const SignupPage = () => {
  const [, navigate] = useLocation();
  return (
    <>
      <h1> Signup page </h1>
      <button onClick={() => navigate('/home')}> Signup </button>
    </>
  );
};
