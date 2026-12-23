import { FC, useRef } from "react";
import { FormControl, FormHelperText, FormLabel, Input } from "@mui/material";
interface FormFIeldProps {
  fieldName: string;
}

export const FormField: FC<FormFIeldProps> = ({ fieldName }) => {
  const currField = fieldName.replaceAll(" ", "");

  return (
    <FormControl>
      <FormLabel>{fieldName}</FormLabel>
      <Input name={currField} placeholder={`write your ${fieldName} here`} type={ fieldName == "password" ? "password" : ""} />
      <FormHelperText />
    </FormControl>
  );
};
