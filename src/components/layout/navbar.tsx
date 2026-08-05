"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, CalendarHeart } from "lucide-react";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { NAV_ITEMS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  // Locale-aware homepage prefix so section anchors resolve from any page.
  const home = locale === routing.defaultLocale ? "" : `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "flex w-full max-w-edge items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled
            ? "bg-white/80 shadow-soft ring-1 ring-ink/5 backdrop-blur-xl"
            : "bg-white/40 ring-1 ring-white/40 backdrop-blur-md",
        )}
      >
        <Logo />

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const cls =
              "group relative rounded-full px-3.5 py-2 text-sm font-medium text-ink/70 transition-colors hover:text-ink";
            const underline = (
              <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-blue transition-transform duration-300 group-hover:scale-x-100" />
            );
            return (
              <li key={item.id}>
                {"route" in item && item.route ? (
                  <Link href={item.href} className={cls}>
                    {t(item.id)}
                    {underline}
                  </Link>
                ) : (
                  <a href={`${home}/${item.href}`} className={cls}>
                    {t(item.id)}
                    {underline}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <Magnetic className="hidden sm:inline-flex">
            <Button href={`${home}/#contact`} size="sm" className="pl-5">
              <CalendarHeart className="h-4 w-4" aria-hidden />
              {t("book")}
            </Button>
          </Magnetic>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t("menu")}
            className="grid h-11 w-11 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col gap-2 bg-background p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("close")}
                  className="grid h-11 w-11 place-items-center rounded-full bg-ink/5 text-ink hover:bg-ink/10"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>

              <nav className="flex flex-col">
                {NAV_ITEMS.map((item, i) => {
                  const cls =
                    "border-b border-ink/5 py-4 text-2xl font-bold tracking-tight text-ink";
                  const anim = {
                    initial: { opacity: 0, x: 24 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.06 * i + 0.1 },
                  };
                  return "route" in item && item.route ? (
                    <motion.div key={item.id} {...anim}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`block ${cls}`}
                      >
                        {t(item.id)}
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.a
                      key={item.id}
                      href={`${home}/${item.href}`}
                      onClick={() => setOpen(false)}
                      className={cls}
                      {...anim}
                    >
                      {t(item.id)}
                    </motion.a>
                  );
                })}
              </nav>

              <div className="mt-auto flex flex-col gap-4">
                <LanguageSwitcher />
                <Button href={`${home}/#contact`} size="lg" onClick={() => setOpen(false)}>
                  <CalendarHeart className="h-5 w-5" aria-hidden />
                  {t("book")}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
