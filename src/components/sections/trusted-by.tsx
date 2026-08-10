"use client";

import { useTranslations } from "next-intl";
import { TRUST_KEYS } from "@/lib/data";

/**
 * Infinite logo marquee. The track is duplicated and translated -50% so the
 * loop is seamless; edges fade out with a mask for a premium finish.
 */
export function TrustedBy() {
  const t = useTranslations("trusted");
  const items = TRUST_KEYS;

  return (
    <section className="border-y border-ink/5 bg-white py-12">
      <div className="container-edge">
        <p className="text-center text-sm font-medium uppercase tracking-[0.16em] text-muted">
          {t("heading")}
        </p>
      </div>

      <div
        className="group relative mt-8 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {/* Two identical groups: the track is exactly 2× one group wide, so
              translateX(-50%) lands one full group over — a seamless loop. */}
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-14 pr-14"
              aria-hidden={dup === 1}
            >
              {items.map((key) => (
                <span
                  key={key}
                  className="select-none whitespace-nowrap text-2xl font-extrabold tracking-tight text-ink/25 transition-colors duration-300 hover:text-ink/60"
                >
                  {t(`items.${key}`)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
