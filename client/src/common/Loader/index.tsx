export function Spinner() {
  return (
    <div className="animate-spin border-foreground border-2 border-t-2 border-t-blue-400 rounded-full w-10 aspect-square mx-auto">
      <span className="sr-only">Loading...</span>
    </div>
  );
}
