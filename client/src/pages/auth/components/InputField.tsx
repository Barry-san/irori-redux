import { InputHTMLAttributes } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  registration: UseFormRegisterReturn;
};

export function InputField({ registration, ...props }: InputFieldProps) {
  return (
    <input
      {...registration}
      {...props}
      className="border focus:ring py-1 px-2 rounded"
    />
  );
}
