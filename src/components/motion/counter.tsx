"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useLocale } from "next-intl";

type CounterProps = {
  value: number;
  suffix?: string;
  className?: string;
};

/** Smoothly counts from 0 to `value` the first time it enters the viewport. */
export function Counter({ value, suffix = "", className }: CounterProps) {
  const locale = useLocale();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 60,
    damping: 18,
    mass: 1,
  });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(() => {
    if (reduce) {
      if (ref.current) {
        ref.current.textContent = value.toLocaleString(locale) + suffix;
      }
      return;
    }
    return spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent =
          Math.round(latest).toLocaleString(locale) + suffix;
      }
    });
  }, [spring, suffix, locale, reduce, value]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}
