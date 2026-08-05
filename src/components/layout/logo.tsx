import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

/** Wordmark + paw glyph. Inline SVG keeps it crisp and dependency-free. */
export function Logo({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "white";
}) {
  return (
    <Link
      href="/"
      aria-label={site.name}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-blue transition-transform duration-500 group-hover:rotate-6">
        <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden>
          <g fill="#C7F34A">
            <ellipse cx="22" cy="24" rx="5" ry="6.5" />
            <ellipse cx="42" cy="24" rx="5" ry="6.5" />
            <ellipse cx="14" cy="35" rx="4.5" ry="6" />
            <ellipse cx="50" cy="35" rx="4.5" ry="6" />
            <path d="M32 33c-7 0-13 5.2-13 11.6 0 4.2 3.2 6.4 7 6.4 2.6 0 4-1.3 6-1.3s3.4 1.3 6 1.3c3.8 0 7-2.2 7-6.4C45 38.2 39 33 32 33z" />
          </g>
        </svg>
      </span>
      <span
        className={cn(
          "text-[1.05rem] font-extrabold tracking-tight",
          tone === "white" ? "text-white" : "text-ink",
        )}
      >
        Skarinou<span className="text-brand-blue">.</span>
      </span>
    </Link>
  );
}
