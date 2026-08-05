import type { LucideIcon } from "lucide-react";
import {
  Syringe,
  Stethoscope,
  Bone,
  Activity,
  FlaskConical,
  Siren,
  ScanLine,
  Scissors,
  FileCheck,
  ShieldCheck,
  Cpu,
  Clock,
  Database,
  HandHeart,
  Wallet,
  Coffee,
} from "lucide-react";

/**
 * Structural data only. All user-facing copy lives in `messages/*.json`
 * and is keyed by the `key` fields below (e.g. `services.items.vaccinations`).
 */

export type Service = {
  key: string;
  icon: LucideIcon;
  image?: string;
};

export const SERVICES: Service[] = [
  { key: "vaccinations", icon: Syringe, image: "/golden-lambrador.png" },
  { key: "surgery", icon: Stethoscope, image: "/vet-examines-cat.png" },
  { key: "dental", icon: Bone },
  { key: "diagnostics", icon: Activity, image: "/dog-with-green-pullover.png" },
  { key: "laboratory", icon: FlaskConical },
  { key: "emergency", icon: Siren },
  { key: "microchipping", icon: ScanLine },
  { key: "grooming", icon: Scissors },
  { key: "certificates", icon: FileCheck },
];

export type Feature = {
  key: string;
  icon: LucideIcon;
  /** Tailwind grid span classes controlling the bento tile size. */
  span: string;
  tone: "blue" | "lime" | "ink" | "white";
};

export const FEATURES: Feature[] = [
  { key: "veterinarians", icon: ShieldCheck, span: "md:col-span-3 md:row-span-2", tone: "blue" },
  { key: "equipment", icon: Cpu, span: "md:col-span-3", tone: "white" },
  { key: "emergency", icon: Clock, span: "md:col-span-3", tone: "lime" },
  { key: "records", icon: Database, span: "md:col-span-2", tone: "white" },
  { key: "compassion", icon: HandHeart, span: "md:col-span-2", tone: "ink" },
  { key: "affordable", icon: Wallet, span: "md:col-span-2", tone: "white" },
];

export type TeamMember = {
  key: string;
  image: string;
  accent: "blue" | "lime";
  icon: LucideIcon;
};

export const TEAM: TeamMember[] = [
  { key: "nikulina", image: "/personel/Anna-Nikulina.png", accent: "blue", icon: Stethoscope },
  { key: "daria", image: "/personel/Daria.png", accent: "lime", icon: HandHeart },
  { key: "natalia", image: "/personel/Natalia.png", accent: "blue", icon: Scissors },
  { key: "anna", image: "/personel/Anna.png", accent: "lime", icon: Coffee },
];

export type Stat = { key: string; value: number; suffix: string };

export const STATS: Stat[] = [
  { key: "experience", value: 15, suffix: "+" },
  { key: "pets", value: 12500, suffix: "+" },
  { key: "emergency", value: 24, suffix: "/7" },
];

/** Gallery images with intrinsic aspect ratios for a stable masonry layout. */
export const GALLERY = [
  { src: "/cat-dog-hero.png", w: 1690, h: 950, tall: false },
  { src: "/golden-lambrador.png", w: 1456, h: 1080, tall: true },
  { src: "/dog-with-green-pullover.png", w: 1440, h: 1080, tall: true },
  { src: "/vet-examines-dog.cat", w: 1690, h: 950, tall: false },
] as const;

export const TESTIMONIAL_KEYS = ["maria", "dimitris", "elena", "yiannis"] as const;

export const FAQ_KEYS = ["hours", "emergency", "insurance", "firstVisit", "languages", "payment"] as const;

export const TRUST_KEYS = ["fecava", "wsava", "petplan", "royalcanin", "hills", "idexx", "cyvet"] as const;
