import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <main className="min-h-screen w-full md:p-6 flex flex-col justify-center items-center gap-3 bg-background text-foreground">
      <article className="flex flex-col gap-2 ">
        <h1 className="font-display text-8xl text-center tracking-widest uppercase underline">
          Irori
        </h1>
        <p className="font-mono text-sm text-center">
          Where thoughts are laid to rest.
        </p>
      </article>

      <div className="grid grid-flow-col gap-4">
        <Link
          to={"/login"}
          className="flex p-3 border rounded-full w-max transition-all duration-200 ease-out relative bg-foreground text-background border-forground overlay hover:underline"
        >
          Log in
        </Link>
        <Link
          to={"/signup"}
          className="flex gap-2 p-3 border border-foreground rounded-full w-max hover:gap-4  transition-all duration-200 ease-out "
        >
          Get Started <ChevronRight />
        </Link>
      </div>
    </main>
  );
}
