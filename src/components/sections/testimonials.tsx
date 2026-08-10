"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TESTIMONIAL_KEYS } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Google's four-colour "G" mark — signals the reviews are real and sourced. */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden focusable="false">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/** Reviewer initials for the monogram avatar (first + last word). */
function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export function Testimonials() {
  const t = useTranslations("testimonials");
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const count = TESTIMONIAL_KEYS.length;

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + count) % count);
    },
    [count],
  );

  const key = TESTIMONIAL_KEYS[index];
  const name = t(`items.${key}.name`);
  const isLime = index % 2 === 1;

  return (
    <section
      id="testimonials"
      className="scroll-mt-28 overflow-hidden py-16 sm:py-24"
    >
      <div className="container-edge">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={t("title")}
              lead={t("lead")}
            />
            {/* Aggregate Google rating — authentic social proof. */}
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 shadow-card ring-1 ring-ink/5">
              <GoogleG className="h-4 w-4" />
              <span className="flex gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-brand-blue text-brand-blue"
                  />
                ))}
              </span>
              <span className="text-sm font-semibold text-ink">
                {t("googleSummary")}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t("prevLabel")}
              className="grid h-14 w-14 place-items-center rounded-full bg-white text-ink shadow-card ring-1 ring-ink/5 transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t("nextLabel")}
              className="grid h-14 w-14 place-items-center rounded-full bg-brand-blue text-white shadow-float transition-all hover:-translate-y-0.5"
            >
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        <div className="relative mt-12 min-h-[24rem] sm:min-h-[22rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={key}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-5xl bg-white p-8 shadow-soft ring-1 ring-ink/5 sm:p-12"
            >
              {/* Oversized decorative quote mark */}
              <Quote
                className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 rotate-180 text-brand-lime/25 sm:right-8 sm:top-8 sm:h-28 sm:w-28"
                aria-hidden
              />

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div
                  className="flex gap-1"
                  role="img"
                  aria-label={t("ratingLabel")}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-brand-blue text-brand-blue"
                      aria-hidden
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-ink">5.0</span>
              </div>

              <blockquote className="relative mt-6 max-w-3xl text-xl font-semibold leading-snug tracking-tight text-ink text-pretty sm:text-2xl">
                “{t(`items.${key}.quote`)}”
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/10 pt-6">
                <span
                  className={cn(
                    "grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-base font-extrabold tracking-tight",
                    isLime
                      ? "bg-brand-lime text-ink"
                      : "bg-brand-blue text-white",
                  )}
                  aria-hidden
                >
                  {initials(name)}
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-ink">{name}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                    <GoogleG className="h-3.5 w-3.5" />
                    {t("source")}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIAL_KEYS.map((k, i) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setDir(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-brand-blue" : "w-2 bg-ink/15 hover:bg-ink/30",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
