import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="w-full h-screen grid place-content-center gap-8">
      <article className="grid gap-2">
        <h1 className="font-display font-medium text-2xl md:text-3xl lg:text-7xl">
          Page not found
        </h1>
        <p className="text-body md:text-lg">
          The page you're looking for doesn't exist
        </p>
      </article>

      <nav>
        <Link to={"/"} className="border p-3 rounded">
          Go back home
        </Link>
      </nav>
    </main>
  );
}
