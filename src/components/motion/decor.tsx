"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

/** Soft, slowly drifting gradient blob used as premium background decoration. */
export function Blob({
  className,
  color = "rgba(11,99,246,0.5)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 h-[36rem] w-[36rem] rounded-full blur-3xl animate-blob-drift",
        className,
      )}
      style={{
        background: `radial-gradient(circle at center, ${color}, transparent 68%)`,
      }}
    />
  );
}

/**
 * Vertical parallax for imagery: the child drifts as the section scrolls,
 * giving depth without distraction.
 */
export function Parallax({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [distance, -distance],
  );

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}
