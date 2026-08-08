import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg text-ink flex items-center justify-center px-6">
      <div className="text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="font-display text-3xl font-bold tracking-tight mt-3">
          Такой страницы не существует.
        </h1>
        <p className="mt-3 text-ink-soft">
          Похоже, она переехала или никогда не существовала.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-accent transition-colors"
        >
          На главную
        </Link>
      </div>
    </div>
  );
}