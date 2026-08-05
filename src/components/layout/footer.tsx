"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  Check,
  ArrowRight,
} from "lucide-react";
import { Logo } from "./logo";
import { Heartbeat } from "@/components/sections/heartbeat";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { NAV_ITEMS, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const SOCIALS = [
  { icon: Instagram, href: site.social.instagram, label: "Instagram" },
  { icon: Facebook, href: site.social.facebook, label: "Facebook" },
  { icon: Linkedin, href: site.social.linkedin, label: "LinkedIn" },
];

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const home = locale === routing.defaultLocale ? "" : `/${locale}`;
  const [subscribed, setSubscribed] = useState(false);

  const hours = [
    { day: t("weekdays"), time: t("weekdaysHours") },
    { day: t("saturday"), time: t("saturdayHours") },
    { day: t("sunday"), time: t("sundayHours") },
  ];

  return (
    <footer className="px-4 pb-6">
      <div className="container-edge overflow-hidden rounded-5xl bg-ink px-6 py-14 text-white sm:px-12 sm:py-16">
        {/* Top: brand + newsletter */}
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Logo tone="white" />
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-white/60 text-pretty">
              {t("tagline")}
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-lime hover:text-ink"
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold">{t("newsletterTitle")}</h3>
            <p className="mt-2 text-sm text-white/60">{t("newsletterText")}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
                (e.target as HTMLFormElement).reset();
                setTimeout(() => setSubscribed(false), 5000);
              }}
              className="mt-5 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                aria-label={t("newsletterPlaceholder")}
                placeholder={t("newsletterPlaceholder")}
                className="w-full rounded-full bg-white/10 px-5 py-3.5 text-white outline-none ring-1 ring-white/15 placeholder:text-white/40 focus:ring-2 focus:ring-brand-lime"
              />
              <button
                type="submit"
                className={cn(
                  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-all",
                  subscribed
                    ? "bg-brand-lime text-ink"
                    : "bg-white text-ink hover:bg-brand-lime",
                )}
              >
                {subscribed ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden />
                    {t("newsletterSuccess")}
                  </>
                ) : (
                  <>
                    {t("newsletterCta")}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Middle: link columns + map */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              {t("exploreTitle")}
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => {
                const cls =
                  "text-white/70 transition-colors hover:text-brand-lime";
                return (
                  <li key={item.id}>
                    {"route" in item && item.route ? (
                      <Link href={item.href} className={cls}>
                        {tNav(item.id)}
                      </Link>
                    ) : (
                      <a href={`${home}/${item.href}`} className={cls}>
                        {tNav(item.id)}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              {t("contactTitle")}
            </h4>
            <ul className="mt-4 flex flex-col gap-3 text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-lime" aria-hidden />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.locality},{" "}
                  {site.address.country}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-center gap-3 transition-colors hover:text-brand-lime"
                >
                  <Phone className="h-5 w-5 shrink-0 text-brand-lime" aria-hidden />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-brand-lime"
                >
                  <Mail className="h-5 w-5 shrink-0 text-brand-lime" aria-hidden />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              {t("hoursTitle")}
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-white/70">
              {hours.map((h) => (
                <li key={h.day} className="flex items-center justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-white/50">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-lime/15 px-3 py-1.5 text-xs font-semibold text-brand-lime">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {t("emergencyNote")}
            </p>
          </div>

          {/* Map */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              {t("mapTitle")}
            </h4>
            <div
              role="img"
              aria-label={t("mapLabel")}
              className="relative mt-4 h-40 overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10"
            >
              {/* Stylised map grid — self-contained, no external request. */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                  backgroundSize: "26px 26px",
                }}
              />
              <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/40 blur-xl" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="relative flex h-4 w-4">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-lime opacity-60" />
                  <MapPin
                    className="relative h-8 w-8 -translate-x-2 -translate-y-2 fill-brand-lime text-ink"
                    aria-hidden
                  />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Signature heartbeat — sits just above the copyright line. */}
        <div className="border-t border-white/10 pt-12">
          <Heartbeat tone="dark" />
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. {t("rights")}
          </p>
          <p>{t("madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}
