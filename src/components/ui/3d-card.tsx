"use client";

import { type MouseEvent, type ReactNode, useCallback, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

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
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springConfig = { stiffness: 140, damping: 20, mass: 0.6 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (reduceMotion || !containerRef.current) return;

      const bounds = containerRef.current.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;

      rotateX.set(((y - bounds.height / 2) / bounds.height) * -10);
      rotateY.set(((x - bounds.width / 2) / bounds.width) * 10);
    },
    [reduceMotion, rotateX, rotateY],
  );

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return (
    <div
      ref={containerRef}
      className={`[perspective:1000px] ${containerClassName ?? ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className={className}
        style={{
          transformStyle: "preserve-3d",
          rotateX: springRotateX,
          rotateY: springRotateY,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function CardBody({ children, className }: CardBodyProps) {
  return (
    <motion.div
      className={className}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
}

export function CardItem({
  children,
  className,
  translateZ = 0,
}: CardItemProps) {
  return (
    <motion.div
      className={className}
      style={{ transform: `translateZ(${translateZ}px)` }}
    >
      {children}
    </motion.div>
  );
}
