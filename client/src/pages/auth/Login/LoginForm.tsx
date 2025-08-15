import { InputField } from "../components/InputField";
import { useForm } from "react-hook-form";
import { useLogin } from "./hooks/useLogin";
import { useNavigate } from "react-router-dom";
import { REQUIRED_FIELD_MESSAGE } from "../../../../constants";

type LoginProps = {
  email: string;
  password: string;
};

export function LoginForm() {
  const { mutate, isPending } = useLogin();
  const navigate = useNavigate();

  function login(data: LoginProps) {
    mutate(data, {
      onSuccess: () => {
        navigate("/");
      },
      onError: (e) => console.log(e),
    });
  }

  const { register, handleSubmit, formState } = useForm<LoginProps>();
  const { errors } = formState;
  return (
    <form className="grid gap-4 p-4 w-full" onSubmit={handleSubmit(login)}>
      <div className="grid grid-flow-row gap-2">
        <label className="font-mono">Email</label>
        <InputField
          registration={register("email", {
            required: REQUIRED_FIELD_MESSAGE,
          })}
          type="email"
          autoComplete="email"
        />
        {errors.email?.message && (
          <p className="text-red-400 font-noto text-sm">
            {errors.email.message}
          </p>
        )}
      </div>
      <div className="grid grid-flow-row gap-2">
        <label className="font-mono">password</label>
        <InputField
          registration={register("password", {
            required: REQUIRED_FIELD_MESSAGE,
            min: {
              value: 6,
              message: "Minimum of 6 characters",
            },
          })}
          type="password"
        />
        {errors.password?.message && (
          <p className="text-red-400 font-noto text-sm">
            {errors.password.message}
          </p>
        )}
      </div>
      <button
        className="bg-neutral-800 text-neutral-200 p-2 rounded font-mono"
        disabled={isPending}
      >
        Log in{" "}
      </button>
    </form>
  );
}
