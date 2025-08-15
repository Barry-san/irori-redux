import { useForm, UseFormRegisterReturn } from "react-hook-form";
import { InputField } from "../components/InputField";
import { REQUIRED_FIELD_MESSAGE } from "../../../../constants";
import { HTMLInputTypeAttribute } from "react";
import { useRegister } from "./hooks/useRegister";
import { toast } from "sonner";

type RegisterFormInputs = {
  username: string;
  password: string;
  email: string;
};

export function RegisterForm() {
  const { mutate, isPending } = useRegister();
  const handleRegister = (data: RegisterFormInputs) => {
    mutate(data, {
      onSuccess: () => {
        toast.success("User created successfully!", {
          description: "proceed to login",
        });
      },
      onError: (e) => console.log(e),
    });
  };
  const { register, formState, handleSubmit } = useForm<RegisterFormInputs>();
  const { errors } = formState;
  return (
    <form
      onSubmit={handleSubmit(handleRegister)}
      className="grid w-full grid-flow-row gap-6"
    >
      <label className="grid gap-2">
        username
        <FormGroup
          inputType="username"
          registration={register("username", {
            required: REQUIRED_FIELD_MESSAGE,
            min: { value: 3, message: "At least 3 characters." },
          })}
          fieldError={errors.username?.message}
        />
      </label>
      <label className="grid gap-2">
        email
        <FormGroup
          inputType="email"
          registration={register("email", {
            required: REQUIRED_FIELD_MESSAGE,
          })}
          fieldError={errors.email?.message}
        />
      </label>

      <label className="grid gap-2 font-mono">
        password
        <FormGroup
          inputType="password"
          registration={register("password", {
            required: REQUIRED_FIELD_MESSAGE,
          })}
          fieldError={errors.password?.message}
        />
      </label>

      <button
        className={
          `${isPending ? "bg-neutral-800 " : "bg-neutral-600 "}` +
          " text-neutral-100 p-2 rounded"
        }
        disabled={isPending}
      >
        Sign Up
      </button>
    </form>
  );
}

function FormGroup({
  inputType,
  registration,
  fieldError,
}: {
  inputType?: HTMLInputTypeAttribute;
  registration: UseFormRegisterReturn;
  fieldError?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <InputField type={inputType} registration={registration} />
      {fieldError && <p className="text-red-400 text-sm">{fieldError}</p>}
    </div>
  );
}
