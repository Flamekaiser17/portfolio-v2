import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-6xl font-bold tracking-tight">404</h1>
      <p className="mt-4 text-[hsl(var(--muted-foreground))]">
        This page doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[hsl(var(--accent))]"
      >
        Back to Home
      </Link>
    </div>
  );
}
