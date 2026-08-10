"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Star, ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { SERVICES } from "@/lib/data";

// Pet portraits stand in for owner avatars — on-brand for a clinic.
const AVATARS = [
  "/vet-examines-cat.png",
  "/golden-lambrador.png",
  "/dog-with-green-pullover.png",
  "/cat-dog-hero.png",
];

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container-edge">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* LEFT — heading, intro, the services, and the CTA, grouped together */}
          <div>
            <Reveal variant="fade">
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
                {t("eyebrow")}
              </span>
            </Reveal>

            <Reveal variant="blur" delay={0.05}>
              <h2 className="mt-5 display-hero text-balance text-3xl text-ink sm:text-4xl lg:text-[2.9rem]">
                {t("headline")}
              </h2>
            </Reveal>

            <Reveal variant="up" delay={0.1}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                {t("intro")}
              </p>
            </Reveal>

            <Stagger className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => {
                const Icon = s.icon;
                return (
                  <StaggerItem
                    key={s.key}
                    className="group flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-background text-brand-blue transition-colors duration-300 group-hover:bg-brand-lime group-hover:text-ink">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {t(`items.${s.key}.title`)}
                    </span>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal variant="up" delay={0.15} className="mt-9">
              <Magnetic>
                <Button href="#contact" variant="lime" size="lg" className="pl-7 pr-2">
                  {t("readMore")}
                  <span className="ml-1 grid h-8 w-8 place-items-center rounded-full bg-ink text-white">
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Button>
              </Magnetic>
            </Reveal>
          </div>

          {/* RIGHT — the clinical photo, on its own, with a social-proof overlay */}
          <Reveal variant="scale" className="relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-card ring-1 ring-ink/5">
              <Image
                src="/vet-examines-cat.png"
                alt={t("imageVetAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-center"
              />
            </div>

            {/* Floating social-proof card */}
            <div className="absolute -bottom-6 -right-3 flex items-center gap-4 rounded-3xl bg-white p-4 shadow-lift ring-1 ring-ink/5 sm:-right-6 sm:p-5">
              <div className="flex items-center">
                {AVATARS.map((src, i) => (
                  <span
                    key={i}
                    className={`relative h-10 w-10 overflow-hidden rounded-full bg-background ring-4 ring-white ${
                      i > 0 ? "-ml-3" : ""
                    }`}
                  >
                    <Image src={src} alt="" fill sizes="40px" className="object-cover" />
                  </span>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-brand-lime text-brand-lime"
                    />
                  ))}
                </div>
                <p className="mt-1 text-sm font-semibold text-ink">
                  <span className="text-brand-blue">{t("reviewsValue")}</span>{" "}
                  <span className="text-muted">{t("reviewsLabel")}</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
