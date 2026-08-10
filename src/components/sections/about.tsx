"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Activity, Award, HeartPulse, type LucideIcon } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { cn } from "@/lib/utils";

/**
 * A single stat: an accent icon chip, the oversized blue figure and a caption.
 * Hairline dividers (from `sm` up) group the three into an editorial band; the
 * lime accent is reserved for the "healthy pets" heart so it stays meaningful.
 */
function Stat({
  icon: Icon,
  value,
  label,
  accent = "blue",
}: {
  icon: LucideIcon;
  value: ReactNode;
  label: string;
  accent?: "blue" | "lime";
}) {
  const isLime = accent === "lime";
  return (
    <StaggerItem className="group flex flex-col gap-4 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-ink/10 sm:[&:not(:first-child)]:pl-6 lg:[&:not(:first-child)]:pl-8">
      <span
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 transition-colors duration-300",
          isLime
            ? "bg-brand-lime/25 text-ink ring-brand-lime/50 group-hover:bg-brand-lime"
            : "bg-brand-blue/10 text-brand-blue ring-brand-blue/15 group-hover:bg-brand-blue group-hover:text-white",
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div>
        <div className="text-4xl font-extrabold leading-none tracking-tight text-ink sm:text-5xl">
          {value}
        </div>
        <div className="mt-2 text-sm font-medium text-muted">{label}</div>
      </div>
    </StaggerItem>
  );
}

export function About() {
  const t = useTranslations("about");
  const reduce = useReducedMotion();

  // Scroll-linked parallax: the dog sits a touch lower and drifts down as the
  // section moves through the viewport, giving it depth against the text.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const dogY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [24, 24] : [8, 84],
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-28 py-16 sm:py-24"
    >
      <div className="container-edge">
        <div className="relative overflow-hidden rounded-5xl bg-white px-6 pt-6 shadow-soft ring-1 ring-ink/5 sm:px-10 sm:pt-10 lg:px-14 lg:pt-14">
          {/* Eyebrow, top-left */}
          <Reveal variant="fade">
            <span className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              {t("eyebrow")}
            </span>
          </Reveal>

          <div className="mt-6 grid items-end gap-10 lg:mt-2 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Dog — the photo's white background blends into the white card,
                and a radial mask feathers its edges so there is no seam. The
                image is anchored to the card's very bottom edge (the card drops
                its bottom padding) so the dog rises straight out of it, with a
                scroll-linked parallax drift. */}
            <div className="relative order-2 min-h-[22rem] sm:min-h-[28rem] lg:order-1 lg:min-h-[34rem]">
              <motion.div
                style={{
                  y: dogY,
                  WebkitMaskImage:
                    "radial-gradient(130% 118% at 45% 100%, #000 62%, transparent 85%)",
                  maskImage:
                    "radial-gradient(130% 118% at 45% 100%, #000 62%, transparent 85%)",
                }}
                className="absolute inset-x-0 bottom-0 mx-auto h-full w-[min(30rem,110%)] lg:left-0 lg:mx-0 lg:w-[38rem]"
              >
                <Image
                  src="/dog-with-green-pullover.png"
                  alt={t("imageAlt")}
                  fill
                  sizes="(max-width: 1024px) 30rem, 38rem"
                  className="object-contain object-bottom"
                />
              </motion.div>
            </div>

            {/* Headline + stats — vertically centred beside the dog on desktop. */}
            <div className="order-1 pb-2 lg:order-2 lg:self-center lg:pb-0">
              <Reveal variant="blur">
                <h2 className="max-w-2xl text-balance text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.9rem]">
                  {t.rich("headline", {
                    hl: (chunks) => (
                      <span className="text-brand-blue">{chunks}</span>
                    ),
                  })}
                </h2>
              </Reveal>

              <Stagger className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8 sm:gap-6">
                <Stat
                  icon={Activity}
                  value="24/7"
                  label={t("stats.expert.label")}
                />
                <Stat
                  icon={Award}
                  value={<Counter value={15} suffix="+" />}
                  label={t("stats.experience.label")}
                />
                <Stat
                  icon={HeartPulse}
                  value="12,5K+"
                  label={t("stats.pets.label")}
                  accent="lime"
                />
              </Stagger>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
