import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("nav");
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-8xl font-extrabold tracking-tightest text-brand-blue">404</p>
      <p className="mt-4 max-w-sm text-lg text-muted">
        This page wandered off — let&apos;s get you back home.
      </p>
      <Button href="/" size="lg" className="mt-8">
        {t("home")}
      </Button>
    </div>
  );
}
