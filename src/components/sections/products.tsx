"use client";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ProductCard } from "@/components/ui/product-card";
import { POPULAR_PRODUCTS } from "@/lib/products";

/** Homepage "popular products" teaser, linking to the full shop. */
export function Products() {
  const t = useTranslations("products");

  return (
    <section id="shop" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container-edge">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            lead={t("lead")}
            className="max-w-xl"
          />
          <Reveal variant="up" delay={0.1}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-blue"
            >
              {t("seeAll")}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_PRODUCTS.map((p) => (
            <StaggerItem key={p.id}>
              <ProductCard product={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
