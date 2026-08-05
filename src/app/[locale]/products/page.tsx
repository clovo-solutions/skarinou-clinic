import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { ProductsBrowser } from "./products-browser";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  return { title: `${t("pageEyebrow")} — Skarinou Clinic`, description: t("pageLead") };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Top padding clears the fixed floating navbar.
  return (
    <div className="pt-28 sm:pt-36">
      <ProductsBrowser />
    </div>
  );
}
