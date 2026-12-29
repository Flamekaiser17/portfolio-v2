"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail?: string;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
  label,
  detail,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      setCount(value);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(value * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, reduceMotion]);

  const formatted =
    decimals > 0
      ? count.toFixed(decimals)
      : value >= 1000
        ? `${(count / 1000).toFixed(count >= value ? 0 : 1)}k`
        : Math.round(count).toString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
      className="min-w-0 text-left"
    >
      <div className="font-mono text-xl font-semibold tracking-tight tabular-nums text-[hsl(var(--foreground))] sm:text-2xl">
        {formatted}
        {suffix}
      </div>
      <div className="mt-1 text-[11px] leading-snug text-[hsl(var(--muted-foreground))]">
        {label}
      </div>
      {detail && (
        <div className="mt-0.5 font-mono text-[10px] text-[hsl(var(--muted-foreground)/0.75)]">
          {detail}
        </div>
      )}
    </motion.div>
  );
}
