import { Stack, Button } from "@mui/material";
import { useLocation } from "wouter";
import { FormField } from "../components/FormField";
import { useUser } from "../hooks/userHook"
import users from "../hard coded data/users.json";
import Swal from "sweetalert2";
//import { useState } from "react";

export const LoginPage = () => {
  const [, navigate] = useLocation();  
  const { setUser } = useUser()
  const userFields = ["user name", "password"];

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const formValues = {
      username: formData.get("username")?.toString() ?? "",
      password: formData.get("password")?.toString() ?? "",
    };
    let isUserExist = false;
    users.forEach((user) => {
      if (user.username === formValues.username && user.password === formValues.password) {
        setUser(user)
        isUserExist = true;
        navigate("/home");
        Swal.fire({ 
            title: "login successfuly",
            icon: "success"
        })
      }
    });

    if (!isUserExist) {
      Swal.fire({
        title: "this user is not in the system, use sign up",
        icon: "error",
      });
    }
  };

  return (
    <div>
      <h1> Login </h1>
      <form onSubmit={(event) => handleSubmit(event)}>
        <Stack spacing={5}>
          {userFields.map((field) => (
            <FormField fieldName={field} />
          ))}
        </Stack>
        <Button type="submit"> Login </Button>
      </form>
    </div>
  );
};
