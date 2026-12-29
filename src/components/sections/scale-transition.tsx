"use client";

import { ScrollExpand } from "@/components/ui/scroll-expand";

function ArchitectureBackdrop() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[hsl(var(--card))]">
      {/* Subtle Dot Grid */}
      <div className="dot-grid absolute inset-0 opacity-80" aria-hidden="true" />

      {/* Soft Ambient Emerald + Sky Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 48%, hsl(160 84% 39% / 0.1), transparent 70%), radial-gradient(ellipse 40% 35% at 50% 52%, hsl(217 91% 60% / 0.07), transparent 68%)",
        }}
      />

      {/* Ultra-Minimal Distributed Node Schematic */}
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full text-[hsl(var(--muted-foreground))] opacity-[0.18] dark:opacity-[0.2]"
        aria-hidden="true"
      >
        {/* Horizontal hairlines */}
        <line x1="80" y1="350" x2="1120" y2="350" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="220" y1="180" x2="980" y2="180" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 8" />
        <line x1="220" y1="520" x2="980" y2="520" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 8" />

        {/* Vertical & diagonal topology links */}
        <line x1="260" y1="350" x2="430" y2="180" stroke="currentColor" strokeWidth="0.9" />
        <line x1="260" y1="350" x2="430" y2="520" stroke="currentColor" strokeWidth="0.9" />
        <line x1="770" y1="180" x2="940" y2="350" stroke="currentColor" strokeWidth="0.9" />
        <line x1="770" y1="520" x2="940" y2="350" stroke="currentColor" strokeWidth="0.9" />
        <line x1="600" y1="180" x2="600" y2="520" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 6" />

        {/* Corner framing brackets */}
        <path d="M 64 96 V 64 H 96" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M 1104 64 H 1136 V 96" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M 64 604 V 636 H 96" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M 1104 636 H 1136 V 604" fill="none" stroke="currentColor" strokeWidth="1" />

        {/* Minimal node markers */}
        {[
          [260, 350],
          [430, 180],
          [430, 520],
          [600, 180],
          [600, 520],
          [770, 180],
          [770, 520],
          [940, 350],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <rect
              x={cx - 10}
              y={cy - 10}
              width="20"
              height="20"
              rx="4"
              fill="hsl(var(--card))"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx={cx} cy={cy} r="2.5" fill="rgb(16 185 129)" />
          </g>
        ))}
      </svg>

      {/* Subtle Top & Bottom Edge Fade to Page Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[hsl(var(--background)/0.45)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[hsl(var(--background)/0.45)] to-transparent"
      />
    </div>
  );
}

export function ScaleTransition() {
  return (
    <section
      aria-label="Engineering scale overview"
      className="relative w-full border-y border-[hsl(var(--border)/0.45)]"
    >
      <ScrollExpand
        useWindowScroll
        media={<ArchitectureBackdrop />}
        title="Built to scale."
        scrollHint="Scroll"
        startWidth={52}
        startHeight={52}
        startRadius={20}
        endRadius={0}
        mediaZoom={1.16}
        scrollDistance={0.85}
        holdDistance={0.2}
        smoothing={0.08}
        overlayScrim={0.25}
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.75)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[hsl(var(--muted-foreground))] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Production Metrics
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-[hsl(var(--foreground))] sm:text-5xl lg:text-6xl">
            Built to scale.
          </h2>
          <p className="mt-5 font-mono text-xs leading-relaxed tabular-nums text-[hsl(var(--muted-foreground))] sm:text-sm md:text-base">
            7.7ms avg latency · 93% prompt reduction · 41 production APIs
          </p>
        </div>
      </ScrollExpand>
    </section>
  );
}
