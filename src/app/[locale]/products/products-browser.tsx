"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/ui/product-card";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/products";
import { cn } from "@/lib/utils";

const FILTERS = ["all", ...PRODUCT_CATEGORIES] as const;

/** Shop page body: category filter pills + a live-filtered product grid. */
export function ProductsBrowser() {
  const t = useTranslations("products");
  const [active, setActive] = useState<(typeof FILTERS)[number]>("all");

  const products =
    active === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === active);

  return (
    <div className="container-edge pb-20 sm:pb-28">
      <SectionHeading
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        lead={t("pageLead")}
        className="max-w-2xl"
      />

      {/* Filters */}
      <div className="mt-10 flex flex-wrap gap-2.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
              active === f
                ? "bg-ink text-white"
                : "bg-white text-ink ring-1 ring-ink/10 hover:bg-white/60",
            )}
          >
            {f === "all" ? t("filterAll") : t(`categories.${f}`)}
          </button>
        ))}
      </div>

      {/* Grid */}
      {products.length > 0 ? (
        <motion.div
          layout
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {products.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <p className="mt-16 text-center text-muted">{t("empty")}</p>
      )}
    </div>
  );
}
