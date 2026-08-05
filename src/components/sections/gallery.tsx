"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

// A staggered, magazine-style row of portrait photos from inside the clinic.
const TILES = [
  { src: "/moment1.jpg", offset: "" },
  { src: "/moment2.jpg", offset: "lg:mt-12" },
  { src: "/moment3.png", offset: "" },
  { src: "/moment4.jpg", offset: "lg:mt-12" },
] as const;

export function Gallery() {
  const t = useTranslations("gallery");
  const [active, setActive] = useState<number | null>(null);

  // The lime line draws itself in as the gallery scrolls into view.
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 85%", "end 60%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % TILES.length)),
    [],
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + TILES.length) % TILES.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, next, prev]);

  return (
    <section id="gallery" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container-edge">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

        <div ref={gridRef} className="relative mt-12">
          {/* Lime ribbon threading behind the tiles — a single continuous
              stroke that terminates in an M-shaped bow at each end (top-left
              loops up, bottom-right loops down) and sweeps in a circular flow
              through all four portraits, visible where the gaps let it peek
              through. Shown at lg, where the 4-column layout matches. */}
          <svg
            aria-hidden
            viewBox="0 0 1280 429"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block"
          >
            <motion.path
              d="M 150 8 C 118 -56 6 -60 34 4 C 55 52 150 48 150 8 C 150 -38 258 -62 268 -6 C 274 44 176 50 150 8 C 132 62 40 96 -6 176 C -34 226 -18 300 60 350 C 150 408 300 470 430 452 C 560 434 616 316 630 226 C 642 150 700 96 806 108 C 930 122 1010 210 1050 320 C 1078 388 1120 432 1160 452 C 1192 516 1300 514 1276 450 C 1258 404 1166 412 1160 452 C 1154 498 1052 522 1044 462 C 1038 412 1132 406 1160 452"
              fill="none"
              stroke="#C7F34A"
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength }}
            />
          </svg>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {TILES.map((tile, i) => (
            <Reveal
              key={i}
              variant="scale"
              delay={i * 0.06}
              className={tile.offset}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={t("openLabel")}
                className="group relative z-10 block aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-ink/5"
              >
                <Image
                  src={tile.src}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/25 group-hover:opacity-100">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-ink backdrop-blur">
                    <Expand className="h-5 w-5" aria-hidden />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label={t("closeLabel")}
              className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label={t("prevLabel")}
              className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[76vh] w-full max-w-4xl overflow-hidden rounded-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={TILES[active].src} alt="" fill sizes="90vw" className="object-contain" />
            </motion.div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label={t("nextLabel")}
              className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
