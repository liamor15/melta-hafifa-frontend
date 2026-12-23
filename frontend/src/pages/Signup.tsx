import { Button, Stack } from "@mui/material";
import { useLocation } from "wouter";
import users from "../hard coded data/users.json";
import { FormField } from "../components/FormField";
import Swal from "sweetalert2";
import { useUser } from "../hooks/userHook";

export const SignupPage = () => {
  const [, navigate] = useLocation();
  const userFields = [
    "user name",
    "password",
    "first name",
    "last name",
    "age",
    "birthdate",
  ];
  const { setUser } = useUser();

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    try {
      event.preventDefault();
      const formData = new FormData(event.target);

      const formValues = {
        username: formData.get("username")?.toString() ?? "",
        password: formData.get("password")?.toString() ?? "",
        firstname: formData.get("firstname")?.toString() ?? "",
        lastname: formData.get("lastname")?.toString() ?? "",
        age: formData.get("age")?.toString() ?? "",
        birthdate: formData.get("birthdate")?.toString() ?? "",
      };
      if (formValues.username === "" || formValues.password === "") {
        Swal.fire({
          title: "user name or password are empty. try again",
          icon: "error",
        });
      } else {
        let isUserExist = false;
        users.forEach((user) => {
          if (user.username === formValues.username) {
            isUserExist = true;
          }
        });

        if (isUserExist) {
          Swal.fire({
            title: "this user is in the system, use login",
            icon: "error",
          });
        } else {
          users.push(formValues);
          setUser(formValues);
          navigate("/home");
          Swal.fire({
            title: "signup successfuly",
            icon: "success",
          });
        }
      }
    } catch (err) {
      Swal.fire({
        title: `${err}`,
        icon: "error",
      });
    }
  };

  return (
    <div>
      <h1> signup </h1>
      <form onSubmit={(event) => handleSubmit(event)}>
        <Stack spacing={5}>
          {userFields.map((field) => (
            <FormField fieldName={field} />
          ))}
        </Stack>
        <Button type="submit"> SignUp </Button>
      </form>
    </div>
  );
};
