"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Blob } from "@/components/motion/decor";
import { FEATURES, type Feature } from "@/lib/data";
import { cn } from "@/lib/utils";

const TONES: Record<Feature["tone"], string> = {
  blue: "bg-brand-blue text-white",
  lime: "bg-brand-lime text-ink",
  ink: "bg-ink text-white",
  white: "bg-white text-ink ring-1 ring-ink/5",
};

const SUBTEXT: Record<Feature["tone"], string> = {
  blue: "text-white/75",
  lime: "text-ink/70",
  ink: "text-white/70",
  white: "text-muted",
};

// Icon-badge colours, plus a hover swap that threads the lime accent through
// every tile on interaction (colours → lime, white → blue, lime → ink).
const BADGE: Record<Feature["tone"], string> = {
  blue: "bg-white/15 text-white group-hover:bg-brand-lime group-hover:text-ink",
  ink: "bg-white/15 text-white group-hover:bg-brand-lime group-hover:text-ink",
  lime: "bg-ink/10 text-ink group-hover:bg-ink group-hover:text-brand-lime",
  white: "bg-background text-brand-blue group-hover:bg-brand-blue group-hover:text-white",
};

// Faint oversized watermark tint, per tile tone.
const GHOST: Record<Feature["tone"], string> = {
  blue: "text-white/[0.08]",
  ink: "text-white/[0.07]",
  lime: "text-ink/[0.09]",
  white: "text-ink/[0.05]",
};

function Tile({ feature }: { feature: Feature }) {
  const t = useTranslations("why");
  const Icon = feature.icon;
  const isFeatured = feature.key === "veterinarians";

  return (
    <StaggerItem
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-4xl p-6 shadow-card lift transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-7",
        TONES[feature.tone],
        feature.span,
      )}
    >
      {/* Top accent bar — scales in on hover for a consistent grid signal. */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 z-20 h-1 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
          feature.tone === "lime" ? "bg-ink/70" : "bg-brand-lime",
        )}
      />

      {/* Large feature tile carries a photo backdrop. */}
      {isFeatured ? (
        <>
          <Image
            src="/golden-lambrador.png"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="absolute inset-0 object-cover object-right opacity-25 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/70 to-brand-blue/10" />
        </>
      ) : (
        // Oversized ghost icon bleeding off the corner — the graphic signature.
        <Icon
          aria-hidden
          strokeWidth={1.5}
          className={cn(
            "pointer-events-none absolute -bottom-5 -right-4 h-36 w-36 transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110 sm:h-44 sm:w-44",
            GHOST[feature.tone],
          )}
        />
      )}

      <div className="relative z-10 flex items-start justify-between">
        <span
          className={cn(
            "grid h-12 w-12 place-items-center rounded-2xl transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110",
            BADGE[feature.tone],
          )}
        >
          <Icon className="h-6 w-6" aria-hidden />
        </span>
      </div>

      <div className="relative z-10 mt-8">
        <h3
          className={cn("font-bold", isFeatured ? "text-2xl sm:text-3xl" : "text-lg")}
        >
          {t(`items.${feature.key}.title`)}
        </h3>
        {/* Short lime rule — grows on hover under the title. */}
        <span
          aria-hidden
          className={cn(
            "mt-3 block h-[3px] w-8 origin-left rounded-full transition-transform duration-500 ease-out group-hover:scale-x-[2.25]",
            feature.tone === "lime" ? "bg-ink/60" : "bg-brand-lime",
          )}
        />
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed",
            SUBTEXT[feature.tone],
            isFeatured && "max-w-md text-base",
          )}
        >
          {t(`items.${feature.key}.text`)}
        </p>
      </div>
    </StaggerItem>
  );
}

export function WhyChooseUs() {
  const t = useTranslations("why");
  return (
    <section className="relative py-16 sm:py-24">
      {/* Ambient depth — clipped so it never leaks past the section. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Blob className="-right-32 top-10 opacity-[0.14]" color="#C7F34A" />
      </div>

      <div className="container-edge relative">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
          className="max-w-2xl"
        />
        <Stagger className="mt-12 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-6">
          {FEATURES.map((f) => (
            <Tile key={f.key} feature={f} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
