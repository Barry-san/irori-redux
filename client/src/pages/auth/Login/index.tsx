import { LoginForm } from "./LoginForm";
import AuthLayout from "../AuthLayout";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <AuthLayout>
      <h1 className="font-display text-3xl text-center underline">Login</h1>
      <LoginForm />
      <p className="text-xs md:text-sm">
        Don't have an account?
        <Link to={"/signup"} className="underline">
          {" "}
          Sign up.
        </Link>
      </p>
    </AuthLayout>
  );
}
