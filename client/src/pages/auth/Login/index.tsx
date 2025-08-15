import { Link } from "react-router-dom";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="grid grid-flow-col min-h-screen gap-4">
      <div className="bg-cover flex flex-col gap-4 font-mono items-center justify-center">
        <p>Irori</p>
        <img src={"/auth-banner.webp"} />
        <p>where thoughts are laid to rest</p>
      </div>
      <article className="p-10 flex flex-col gap-4 items-center justify-center">
        <h1 className="font-display text-3xl">Log in.</h1>
        <LoginForm />
        <p className="text-sm">
          Don't have an account?{" "}
          <Link to={"/signup"} className="underline">
            Sign up
          </Link>
        </p>
      </article>
    </main>
  );
}
