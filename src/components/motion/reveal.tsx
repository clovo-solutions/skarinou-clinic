"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Reveal style. */
  variant?: "up" | "blur" | "scale" | "fade";
  as?: "div" | "section" | "li" | "span";
  once?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

function buildVariants(variant: RevealProps["variant"]): Variants {
  switch (variant) {
    case "blur":
      return {
        hidden: { opacity: 0, y: 24, filter: "blur(14px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
      };
    case "scale":
      return {
        hidden: { opacity: 0, scale: 0.94 },
        visible: { opacity: 1, scale: 1 },
      };
    case "fade":
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      };
    default:
      return {
        hidden: { opacity: 0, y: 34 },
        visible: { opacity: 1, y: 0 },
      };
  }
}

/** Fade / blur / scale reveal triggered when the element scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  as = "div",
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={buildVariants(variant)}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

/** Container that staggers the reveal of its direct <StaggerItem> children. */
export function Stagger({
  children,
  className,
  delay = 0,
  gap = 0.09,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  gap?: number;
  as?: "div" | "ul";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: gap, delayChildren: delay },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag className={cn(className)} variants={staggerItemVariants}>
      {children}
    </MotionTag>
  );
}
