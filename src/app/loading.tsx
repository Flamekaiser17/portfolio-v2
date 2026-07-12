export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      {/* Dot Grid Background */}
      <div className="dot-grid radial-fade absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Pulsing logo placeholder */}
        <div className="h-12 w-12 rounded-xl bg-[hsl(var(--muted))] loading-pulse" />

        {/* Skeleton heading */}
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-64 rounded-lg bg-[hsl(var(--muted))] loading-pulse" />
          <div className="h-5 w-48 rounded-lg bg-[hsl(var(--muted))] loading-pulse" style={{ animationDelay: "0.2s" }} />
        </div>

        {/* Skeleton paragraph */}
        <div className="flex flex-col items-center gap-2">
          <div className="h-4 w-80 rounded bg-[hsl(var(--muted))] loading-pulse" style={{ animationDelay: "0.4s" }} />
          <div className="h-4 w-64 rounded bg-[hsl(var(--muted))] loading-pulse" style={{ animationDelay: "0.6s" }} />
        </div>

        {/* Loading text */}
        <p className="text-sm text-[hsl(var(--muted-foreground))] loading-pulse">
          Loading&hellip;
        </p>
      </div>
    </div>
  );
}
