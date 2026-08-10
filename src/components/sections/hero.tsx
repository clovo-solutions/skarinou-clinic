"use client";

import Image from "next/image";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, PawPrint, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { Counter } from "@/components/motion/counter";
import { Blob } from "@/components/motion/decor";
import { Reveal } from "@/components/motion/reveal";
import { STATS } from "@/lib/data";

// Feather just the very top edge so the photo's gray dissolves — into the blue
// while inside the panel, and into the gray band once the head rises above it.
// A FIXED pixel height (not a %) keeps the fade thin on tall/large layouts so
// it never reaches the dog's head — otherwise the head turns translucent and
// the sticky wordmark shows through it.
const TOP_FADE = {
  WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 72px)",
  maskImage: "linear-gradient(to bottom, transparent 0, #000 72px)",
} as const;

// A few happy patients for the social-proof avatar stack under the stat.
const HERO_PETS = [
  "/golden-lambrador.png",
  "/dog-with-green-pullover.png",
  "/cat-dog-hero.png",
] as const;

/**
 * Full-width blue pitch. The oversized cat-and-dog photo bleeds into the
 * right of the panel and is driven by scroll: as the section moves up, the
 * pets drift upward so the dog's head rises past the top edge of the blue
 * (the section itself does not clip, so the head shows over the band above).
 */
export function Hero() {
  const t = useTranslations("hero");
  const tStats = useTranslations("stats");
  const reduce = useReducedMotion();

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const petsY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [60, -120],
  );

  return (
    <section
      ref={ref}
      className="relative rounded-t-[2rem] bg-brand-blue sm:rounded-t-[2.75rem]"
    >
      {/* Decorative glow, clipped to the panel so it never leaks out. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.75rem]">
        <Blob className="-left-24 -top-24 opacity-30" color="rgba(255,255,255,0.5)" />
      </div>

      {/* Oversized pets (desktop). Bounded to the same max width as the nav
          header (max-w-edge, centred) so the photo aligns to the content's
          right edge and never sprawls on ultra-wide screens; parallax still
          lets the head exit the top edge. */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
        <motion.div
          style={{ y: petsY, ...TOP_FADE }}
          className="absolute bottom-0 right-0 aspect-[3/2] w-[64%] xl:w-[60%] 2xl:w-[56%]"
        >
          <Image
            src="/cat-dog-hero.png"
            alt={t("imageAltHero")}
            fill
            priority
            sizes="(min-width: 1536px) 56vw, (min-width: 1280px) 60vw, 64vw"
            className="object-cover object-bottom"
          />
        </motion.div>
      </div>

      <div className="container-edge relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="lg:max-w-[40%]">
          <Reveal variant="blur">
            <h2 className="display-hero max-w-xl text-balance text-4xl text-white sm:text-5xl lg:text-6xl">
              {t("subheadline")}
            </h2>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75 text-pretty">
              {t("description")}
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button href="#services" variant="lime" size="lg" className="pl-7">
                  {t("ctaSecondary")}
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Magnetic>
              <Button
                href="#contact"
                variant="ghost"
                size="lg"
                className="bg-white/10 text-white ring-1 ring-inset ring-white/20 hover:bg-white/20"
              >
                <PawPrint className="h-5 w-5" aria-hidden />
                {t("ctaPrimary")}
              </Button>
            </div>
          </Reveal>

          {/* Social-proof stat — inline beneath the CTAs. */}
          <Reveal variant="up" delay={0.28}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/15 pt-6">
              <div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-5xl font-extrabold tracking-tight text-white">
                    <Counter value={STATS[1].value} />
                  </span>
                  <span className="text-4xl font-extrabold text-brand-lime">
                    {STATS[1].suffix}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-white/70">
                  {tStats("pets.label")}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex -space-x-3">
                  {HERO_PETS.map((src) => (
                    <span
                      key={src}
                      className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-brand-blue"
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </span>
                  ))}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-lime text-ink ring-2 ring-brand-blue">
                    <PawPrint className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="flex gap-0.5"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-brand-lime text-brand-lime"
                        aria-hidden
                      />
                    ))}
                  </span>
                  <span className="text-xs font-medium text-white/70">
                    {tStats("pets.trust")}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Photo (mobile / tablet) — stacks under the copy. */}
          <Reveal variant="scale" delay={0.2} className="mt-10 lg:hidden">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <Image
                src="/cat-dog-hero.png"
                alt={t("imageAltHero")}
                fill
                sizes="100vw"
                className="object-cover object-bottom"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
