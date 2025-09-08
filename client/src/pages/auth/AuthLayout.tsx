import { useGithub } from "./hooks/useGithubLogin";
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid grid-flow-col min-h-screen gap-4">
      <article className="p-10 grid gap-4 md:gap-8 place-content-center">
        {children}
        <div>
          <p className="text-sm md:text-base lg:text-xl lines relative text-center">
            OR
          </p>
        </div>

        <OauthContainer />
      </article>
    </main>
  );
}

function OauthContainer() {
  const { mutate } = useGithub();
  return (
    <div className="grid gap-4">
      <button
        onClick={() => mutate()}
        title="github login"
        className="px-2 py-1 bg-background text-foreground flex gap-4 items-center justify-between border"
      >
        <span>Login with Github </span>{" "}
        <img src={"/logos/github.svg"} alt="github logo" />
      </button>

      <button
        onClick={() => mutate()}
        title="google login"
        className="px-2 py-1 bg-background text-foreground flex gap-4 items-center justify-between border"
      >
        <span>Login with Google </span>{" "}
        <img src={"/logos/google.svg"} alt="github logo" />
      </button>
    </div>
  );
}
