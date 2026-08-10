"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A lowercase "i" whose tittle is lime. Rendered as a dotless "ı" with a
 * separately coloured dot positioned where the tittle sits.
 */
function LimeDotI() {
  return (
    <span className="relative inline-block leading-none">
      ı
      <span
        aria-hidden
        className="absolute left-[calc(50%_+_0.021em)] top-[0.117em] h-[0.13em] w-[0.13em] -translate-x-1/2 rounded-full bg-brand-lime"
      />
    </span>
  );
}

/**
 * Grayish opening band holding the clinic wordmark "Skarinou Clinic" (the two
 * dots on the i's in "Clinic" are lime). It is `sticky` at the top, so the blue
 * pitch section that follows scrolls up and slides over it.
 */
export function TopCover() {
  return (
    <section className="sticky top-0 z-0 overflow-hidden bg-gradient-to-b from-[#EAEBED] to-[#DCDEE1]">
      <div className="container-edge flex min-h-[30svh] items-center pb-6 pt-24 sm:pt-28">
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="relative mx-auto w-full text-center font-display font-extrabold leading-[0.82] tracking-tightest text-ink text-[clamp(3.25rem,17vw,5.5rem)] md:whitespace-nowrap md:text-[clamp(4rem,13.5vw,11rem)]"
        >
          <span className="block md:inline">Skarinou</span>{" "}
          <span className="block md:inline">
            Cl<LimeDotI />n<LimeDotI />c
          </span>
        </motion.h1>
      </div>
    </section>
  );
}
