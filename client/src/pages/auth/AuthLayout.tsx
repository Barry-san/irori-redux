export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid grid-flow-col min-h-screen gap-4">
      <div className="bg-cover flex flex-col gap-4 font-mono items-center justify-center">
        <p>Irori</p>
        <img src={"/auth-banner.webp"} />
        <p>where thoughts are laid to rest</p>
      </div>
      <article className="p-10 flex flex-col gap-4 items-center justify-center">
        {children}
      </article>
    </main>
  );
}
