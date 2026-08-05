"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { FAQ_KEYS } from "@/lib/data";
import { cn } from "@/lib/utils";

function Item({
  faqKey,
  open,
  onToggle,
}: {
  faqKey: string;
  open: boolean;
  onToggle: () => void;
}) {
  const t = useTranslations("faq");
  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl bg-white ring-1 transition-shadow duration-300",
        open ? "shadow-card ring-ink/10" : "ring-ink/5",
      )}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="text-lg font-bold text-ink">
            {t(`items.${faqKey}.q`)}
          </span>
          <span
            className={cn(
              "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300",
              open ? "bg-brand-blue text-white" : "bg-background text-ink",
            )}
          >
            <Plus
              className={cn(
                "h-5 w-5 transition-transform duration-300",
                open && "rotate-45",
              )}
              aria-hidden
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-6 pr-14 text-muted leading-relaxed">
              {t(`items.${faqKey}.a`)}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const t = useTranslations("faq");
  const [open, setOpen] = useState<string | null>(FAQ_KEYS[0]);

  return (
    <section id="faq" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container-edge">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            lead={t("lead")}
          />
          <div className="flex flex-col gap-3">
            {FAQ_KEYS.map((key) => (
              <Reveal key={key} variant="up">
                <Item
                  faqKey={key}
                  open={open === key}
                  onToggle={() => setOpen(open === key ? null : key)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
