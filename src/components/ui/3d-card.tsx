"use client";

import { type MouseEvent, type ReactNode, useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardContainerProps {
  containerClassName?: string;
  className?: string;
  children: ReactNode;
}

interface CardBodyProps {
  className?: string;
  children: ReactNode;
}

interface CardItemProps {
  translateZ?: number;
  className?: string;
  children: ReactNode;
}

export function CardContainer({
  children,
  className,
  containerClassName,
}: CardContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (reduceMotion || !containerRef.current) return;

      const bounds = containerRef.current.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;

      containerRef.current.style.setProperty("--spotlight-x", `${x}px`);
      containerRef.current.style.setProperty("--spotlight-y", `${y}px`);
    },
    [reduceMotion],
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={cn("group/spotlight relative rounded-xl", containerClassName)}
    >
      <div className={cn("relative", className)}>
        {children}
        {!reduceMotion && (
          <>
            <div
              aria-hidden="true"
              className="spotlight-surface pointer-events-none absolute inset-0 z-10 rounded-xl opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
            />
            <div
              aria-hidden="true"
              className="spotlight-border pointer-events-none absolute inset-0 z-10 rounded-xl opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
            />
          </>
        )}
      </div>
    </div>
  );
}

export function CardBody({ children, className }: CardBodyProps) {
  return <div className={cn("relative", className)}>{children}</div>;
}

export function CardItem({ children, className }: CardItemProps) {
  return <div className={cn("relative z-20", className)}>{children}</div>;
}
