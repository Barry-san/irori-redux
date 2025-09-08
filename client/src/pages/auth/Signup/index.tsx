import { Link } from "react-router-dom";
import AuthLayout from "../AuthLayout";
import { RegisterForm } from "./RegisterForm";

export default function SignUpPage() {
  return (
    <AuthLayout>
      <h1 className="font-display text-3xl underline text-center">Sign up</h1>
      <RegisterForm />
      <p className="text-sm text-center">
        Already have an account?{" "}
        <Link to={"/login"} className="underline">
          log in
        </Link>
      </p>
    </AuthLayout>
  );
}
