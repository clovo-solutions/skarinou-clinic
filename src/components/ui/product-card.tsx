import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { type Product, TONES } from "@/lib/products";

/** A single shop product — real photo on a white panel + a small corner icon. */
export function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("products");
  const Icon = product.icon;

  return (
    <article className="group flex flex-col overflow-hidden rounded-4xl bg-white shadow-card ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      {/* Photo panel — white so white/transparent product shots blend seamlessly. */}
      <div className="relative aspect-[5/4] border-b border-ink/5 bg-white p-5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.06]"
        />

        {/* Category icon — small, tucked into the top-right corner. */}
        <span
          className={cn(
            "absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full",
            TONES[product.tone],
          )}
        >
          <Icon className="h-4 w-4" aria-hidden />
        </span>

        {product.popular && (
          <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
            {t("popular")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted">
          {t(`categories.${product.category}`)}
        </span>
        <h3 className="mt-1 font-bold leading-snug text-ink">{product.name}</h3>
        <div className="mt-4">
          <span className="text-lg font-extrabold tracking-tight text-ink">
            {t("currency")}
            {product.price}
          </span>
        </div>
      </div>
    </article>
  );
}
