import { useNavigate } from "react-router";

export const SignupPage = () => {
    const navigate = useNavigate();
  return (
    <>
      <h1> Signup page </h1>
      <button onClick={() => navigate('/home')}> Signup </button>
    </>
  );
};
