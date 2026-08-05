import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/** Editorial eyebrow + oversized title + supporting lead, reused per section. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "ink",
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  tone?: "ink" | "white";
  className?: string;
  children?: ReactNode;
}) {
  const isWhite = tone === "white";
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Reveal variant="fade">
        <span
          className={cn(
            "eyebrow",
            isWhite && "text-brand-lime",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isWhite ? "bg-brand-lime" : "bg-brand-blue",
            )}
          />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal variant="blur" delay={0.05}>
        <h2
          className={cn(
            "display-hero max-w-3xl text-balance text-4xl sm:text-5xl lg:text-6xl",
            isWhite ? "text-white" : "text-ink",
            align === "center" && "mx-auto",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal variant="up" delay={0.1}>
          <p
            className={cn(
              "max-w-xl text-lg leading-relaxed text-pretty",
              isWhite ? "text-white/70" : "text-muted",
              align === "center" && "mx-auto",
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
