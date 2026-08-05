"use client";

import Image from "next/image";
import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TESTIMONIAL_KEYS } from "@/lib/data";
import { cn } from "@/lib/utils";

const AVATARS = [
  "/golden-lambrador.png",
  "/dog-with-green-pullover.png",
  "/cat-dog-hero.png",
  "/vet-examines-cat.png",
];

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

  return (
    <section
      id="testimonials"
      className="scroll-mt-28 overflow-hidden py-16 sm:py-24"
    >
      <div className="container-edge">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            lead={t("lead")}
            className="max-w-xl"
          />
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

        <div className="relative mt-12 min-h-[22rem] sm:min-h-[20rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={key}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 rounded-5xl bg-white p-8 shadow-soft ring-1 ring-ink/5 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-12"
            >
              <div className="flex flex-col items-start gap-5 lg:items-center">
                <div className="relative h-24 w-24 overflow-hidden rounded-3xl bg-background lg:h-32 lg:w-32">
                  <Image
                    src={AVATARS[index]}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <Quote
                  className="h-10 w-10 text-brand-lime lg:hidden"
                  aria-hidden
                />
              </div>

              <div className="flex flex-col justify-center">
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
                <blockquote className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-ink text-balance sm:text-3xl">
                  “{t(`items.${key}.quote`)}”
                </blockquote>
                <figcaption className="mt-6">
                  <div className="font-bold text-ink">
                    {t(`items.${key}.name`)}
                  </div>
                  <div className="text-sm text-muted">
                    {t(`items.${key}.pet`)}
                  </div>
                </figcaption>
              </div>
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
