import Image from "next/image";
import { cn } from "@/lib/utils";

// Repeated twice so the phrase fills the full circle seamlessly.
const PHRASE = "Book a visit ✦ Skarinou Clinic ✦ ";

/**
 * Premium circular badge: a full-colour portrait sits at the back, framed by a
 * lime ring (its centre is transparent, so the area behind the portrait is not
 * green). Uppercase text rides that ring and rotates slowly and seamlessly
 * (clockwise, linear, ~20s/rev) while the portrait stays perfectly still.
 * Perfectly circular and fluid at any size — the parent just sets a width.
 */
export function CircularBadge({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square select-none", className)}>
      {/* Portrait — behind the ring, in colour, on a transparent centre. */}
      <div className="absolute left-1/2 top-1/2 aspect-square w-[76%] -translate-x-1/2 -translate-y-1/2">
        <Image
          src="/clyde-cutout.png"
          alt=""
          fill
          sizes="200px"
          className="object-contain"
        />
      </div>

      {/* Lime ring with a transparent centre (sits over the portrait's edges). */}
      <div
        className="absolute inset-0 rounded-full shadow-lift"
        style={{
          background:
            "radial-gradient(circle closest-side, transparent 60%, #C7F34A 60.5%)",
        }}
      />

      {/* Rotating text ring (only this spins) */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full animate-spin-slow motion-reduce:animate-none"
        aria-hidden
      >
        <defs>
          <path
            id="badge-curve"
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
            fill="none"
          />
        </defs>
        <text
          fill="#0A0A0A"
          style={{
            fontFamily: "var(--font-manrope), sans-serif",
            fontSize: "13px",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          <textPath
            href="#badge-curve"
            startOffset="0"
            textLength="490"
            lengthAdjust="spacing"
          >
            {PHRASE + PHRASE}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
