export default function Loading() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="border-b border-line h-18.25" />
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="h-4 w-40 rounded bg-line/60 animate-pulse" />
        <div className="mt-4 h-14 w-full max-w-lg rounded bg-line/60 animate-pulse" />
        <div className="mt-3 h-14 w-full max-w-md rounded bg-line/60 animate-pulse" />
      </div>
    </div>
  );
}