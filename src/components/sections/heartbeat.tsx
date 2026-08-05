"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

// A calm baseline with three clean QRS beats — the clinic's vital-sign motif.
const ECG =
  "M0,62 H210 L235,62 248,20 262,102 276,62 H560 L585,62 598,20 612,102 626,62 H910 L935,62 948,20 962,102 976,62 H1200";

/**
 * Signature "vital sign" band. The monitor track draws itself in on view, then a
 * lime pulse sweeps the line continuously — the site's one bold moment, grounded
 * in what a clinic actually does: watch over a heartbeat. Tone-aware so it reads
 * on the dark footer (faint white track) or a light section (faint ink track).
 */
export function Heartbeat({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const t = useTranslations("pulse");
  const reduce = useReducedMotion();
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "mx-auto flex max-w-4xl flex-col items-center gap-5",
        className,
      )}
    >
      <div className="relative w-full">
        <svg viewBox="0 0 1200 120" className="w-full" fill="none" aria-hidden="true">
          {/* Faint monitor track — draws itself in once, on view. */}
          <motion.path
            d={ECG}
            stroke={dark ? "#FFFFFF" : "#0A0A0A"}
            strokeOpacity={dark ? "0.18" : "0.1"}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? undefined : { pathLength: 0 }}
            whileInView={reduce ? undefined : { pathLength: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          {/* Lime pulse — a single lit segment sweeping the whole trace. */}
          <path
            d={ECG}
            pathLength={100}
            stroke="#C7F34A"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="16 84"
            className="animate-ecg-sweep [filter:drop-shadow(0_0_5px_rgba(199,243,74,0.85))]"
          />
        </svg>
      </div>
      <p
        className={cn(
          "flex items-center gap-2.5 text-center text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm",
          dark ? "text-white/55" : "text-muted",
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
        {t("text")}
        <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
      </p>
    </div>
  );
}
