"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const SEGMENTS = [0.36, 0.22, 0.11, 0.04] as const;

export interface RelayAgent {
  id: string;
  name: string;
  task?: string;
  icon?: ReactNode;
  color?: string;
  disabled?: boolean;
}

export interface AgentRelayProps {
  agents?: RelayAgent[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  label?: string;
  width?: number | string;
  spacing?: number;
  duration?: number;
  showTasks?: boolean;
  colored?: boolean;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_AGENTS: RelayAgent[] = [
  { id: "vidcore", name: "VidCore", task: "ONNX · 14ms RAG", color: "#10b981" },
  { id: "trackhive", name: "TrackHive", task: "Redis GEO · 7.7ms", color: "#10b981" },
  { id: "scalecart", name: "ScaleCart", task: "PostgreSQL · ACID", color: "#10b981" },
];

function DefaultMark({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="18"
      height="18"
      aria-hidden="true"
    >
      {index % 3 === 0 ? (
        Array.from({ length: 10 }, (_, i) => (
          <rect
            key={i}
            x="10.65"
            y="1"
            width="2.7"
            height="7.9"
            rx="1.35"
            transform={`rotate(${i * 36} 12 12)`}
          />
        ))
      ) : index % 3 === 1 ? (
        <path d="M12 12A10 10 0 0 1 2 2h10zm0 0a10 10 0 0 1 10-10v10zm0 0a10 10 0 0 1 10 10H12zm0 0A10 10 0 0 1 2 22V12z" />
      ) : (
        <path d="m1 18 7-13h4l-7 13zm6 0 7-13h4l-7 13zm6 0 5.2-9.6L23 18z" />
      )}
    </svg>
  );
}

export function AgentRelay({
  agents = DEFAULT_AGENTS,
  value,
  defaultValue,
  onChange,
  label = "Gateway",
  width = "100%",
  spacing = 12,
  duration = 720,
  showTasks = true,
  colored = true,
  disabled = false,
  className = "",
  style,
}: AgentRelayProps) {
  const prefersReducedMotion = useReducedMotion();
  const [local, setLocal] = useState<string | undefined>(
    defaultValue ?? agents.find((a) => !a.disabled)?.id,
  );
  const available = agents.filter((a) => !a.disabled);
  const selected =
    agents.find((a) => a.id === (value ?? local)) ?? available[0];

  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pulseRef = useRef<SVGGElement | null>(null);
  const hubRef = useRef<SVGSVGElement | null>(null);
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const speedRef = useRef(duration);

  useEffect(() => {
    speedRef.current = duration;
  }, [duration]);

  useEffect(() => {
    const mediaReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (
      !pulseRef.current ||
      !hubRef.current ||
      !targetRef.current ||
      !speedRef.current ||
      prefersReducedMotion ||
      mediaReduced
    ) {
      return undefined;
    }

    const ms = Math.max(100, speedRef.current);
    const trail = Array.from(pulseRef.current.children).map((path, i) => {
      const len = SEGMENTS[i] ?? 0.04;
      return path.animate(
        [
          { strokeDashoffset: String(0.08 + len), opacity: 0 },
          { strokeDashoffset: String(len - 0.31), opacity: 1, offset: 0.26 },
          { strokeDashoffset: String(len - 0.94), opacity: 1, offset: 0.72 },
          { strokeDashoffset: String(len - 1.42), opacity: 0 },
        ],
        { duration: ms, easing: "cubic-bezier(.36,0,.26,1)" },
      );
    });

    const spin = hubRef.current.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(90deg)" }],
      { duration: ms * 0.84, easing: "cubic-bezier(.2,.82,.22,1)" },
    );

    const arrival = targetRef.current.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.92)", offset: 0.28 },
        { transform: "scale(1.07)", offset: 0.58 },
        { transform: "scale(1)" },
      ],
      { delay: ms * 0.5, duration: ms * 0.63 },
    );

    return () => {
      trail.forEach((a) => a.cancel());
      spin.cancel();
      arrival.cancel();
    };
  }, [selected?.id, prefersReducedMotion]);

  if (!agents.length) return null;

  const choose = (agent: RelayAgent) => {
    if (disabled || agent.disabled || selected?.id === agent.id) return;
    if (value === undefined) setLocal(agent.id);
    onChange?.(agent.id);
  };

  const gap = Math.max(0, spacing);
  const rowHeight = showTasks ? 60 : 48;
  const step = rowHeight + gap;
  const totalHeight = agents.length * step - gap;

  const wirePath = (index: number) => {
    const y = index * step + rowHeight / 2;
    return `M0 ${totalHeight / 2} C68 ${totalHeight / 2} 52 ${y} 120 ${y}`;
  };

  const activePath = selected ? wirePath(agents.indexOf(selected)) : "";
  const activeColor =
    colored && selected?.color ? selected.color : "#10b981";

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    agent: RelayAgent,
  ) => {
    const keys = [
      "ArrowDown",
      "ArrowRight",
      "ArrowUp",
      "ArrowLeft",
      "Home",
      "End",
    ];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    const currentIndex = available.indexOf(agent);
    const delta = keys.indexOf(event.key) < 2 ? 1 : -1;
    const next =
      event.key === "Home"
        ? available[0]
        : event.key === "End"
          ? available[available.length - 1]
          : available[(currentIndex + delta + available.length) % available.length];

    if (!next) return;
    optionRefs.current[agents.indexOf(next)]?.focus();
    choose(next);
  };

  return (
    <div
      className={cn(
        "flex w-full max-w-full items-center text-sm tracking-[-0.015em] text-[hsl(var(--foreground))]",
        className,
      )}
      style={{
        maxWidth: typeof width === "number" ? `${width}px` : width,
        ...style,
      }}
      role="radiogroup"
      aria-label="Route to engineering system"
      aria-disabled={disabled}
    >
      {/* Root Hub / Gateway */}
      <div
        className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] shadow-xs"
        style={{ color: activeColor }}
      >
        <svg
          ref={hubRef}
          viewBox="0 0 28 28"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          {[0, 90, 180, 270].map((angle) => (
            <path
              key={angle}
              d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z"
              transform={`rotate(${angle} 14 14)`}
            />
          ))}
        </svg>
        {label && (
          <span className="absolute top-[calc(100%+8px)] max-w-[76px] truncate font-mono text-[11px] font-medium text-[hsl(var(--muted-foreground))]">
            {label}
          </span>
        )}
      </div>

      {/* Curved Signal Wires */}
      <svg
        className="block min-w-[44px] flex-1"
        viewBox={`0 0 120 ${totalHeight}`}
        style={{ height: totalHeight }}
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        {agents.map((agent, i) => (
          <path
            key={agent.id}
            d={wirePath(i)}
            stroke="hsl(var(--border-hover))"
            opacity="0.7"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {selected && (
          <g stroke={activeColor} strokeWidth="1.6" strokeLinecap="round">
            <path
              d={activePath}
              opacity="0.8"
              vectorEffect="non-scaling-stroke"
            />
            <g ref={pulseRef}>
              {SEGMENTS.map((len, i) => (
                <path
                  key={len}
                  d={activePath}
                  pathLength={1}
                  stroke={i === 3 ? "hsl(var(--foreground))" : activeColor}
                  strokeOpacity={i === 3 ? 0.9 : 0.34 + i * 0.22}
                  strokeWidth={3.6 - i * 0.55}
                  strokeDasharray={`${len} 2`}
                  strokeDashoffset="0.45"
                  opacity="0"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>
        )}
      </svg>

      {/* Target System Nodes */}
      <div className="grid w-[56%] min-w-0 shrink-0 sm:w-[58%]" style={{ gap }}>
        {agents.map((agent, i) => {
          const active = selected?.id === agent.id;
          const tint = colored && agent.color ? agent.color : "#10b981";

          return (
            <button
              key={agent.id}
              type="button"
              ref={(node) => {
                optionRefs.current[i] = node;
              }}
              role="radio"
              aria-checked={active}
              tabIndex={
                active || (selected?.disabled && available[0] === agent) ? 0 : -1
              }
              disabled={disabled || agent.disabled}
              style={{ height: rowHeight }}
              onClick={() => choose(agent)}
              onKeyDown={(e) => handleKeyDown(e, agent)}
              className={cn(
                "focus-ring flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border px-2 py-1.5 text-left transition-colors sm:gap-3 sm:px-2.5",
                "disabled:cursor-default disabled:opacity-50",
                active
                  ? "border-emerald-500/45 bg-emerald-500/[0.08] dark:border-emerald-400/40 dark:bg-emerald-500/[0.1]"
                  : "border-[hsl(var(--border))] bg-[hsl(var(--background)/0.75)] hover:border-[hsl(var(--border-hover))] hover:bg-[hsl(var(--accent)/0.6)]",
                !prefersReducedMotion && "active:scale-[0.98]",
              )}
            >
              <span
                ref={active ? targetRef : undefined}
                aria-hidden="true"
                className={cn(
                  "grid aspect-square h-[calc(100%-2px)] shrink-0 place-items-center rounded-lg border transition-colors",
                  active
                    ? "border-emerald-500/30 bg-emerald-500 text-white dark:bg-emerald-500 dark:text-[#09090B]"
                    : "border-[hsl(var(--border))] bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]",
                )}
                style={
                  active && tint !== "#10b981"
                    ? { backgroundColor: tint }
                    : undefined
                }
              >
                {agent.icon ?? <DefaultMark index={i} />}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium leading-tight text-[hsl(var(--foreground))]">
                  {agent.name}
                </span>
                {showTasks && agent.task && (
                  <span className="mt-0.5 block truncate font-mono text-[11px] leading-tight tabular-nums text-[hsl(var(--muted-foreground))]">
                    {agent.task}
                  </span>
                )}
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "mr-1 h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200",
                  active
                    ? "scale-100 bg-emerald-500 opacity-100"
                    : "scale-50 bg-emerald-500 opacity-0",
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default AgentRelay;
