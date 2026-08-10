import Image from "next/image";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

/** Wordmark + the clinic logo mark, framed in the brand-blue tile. */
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
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-brand-blue transition-transform duration-500 group-hover:rotate-6">
        <Image
          src="/logo.svg"
          alt=""
          fill
          sizes="36px"
          className="object-contain p-1"
        />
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
