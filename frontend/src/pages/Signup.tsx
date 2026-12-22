import { useNavigate } from "react-router";

export const Signup = () => {
    const navigate = useNavigate();
  return (
    <>
      <h1> Signup page </h1>
      <button onClick={() => navigate('/home')}> Signup </button>
    </>
  );
};
