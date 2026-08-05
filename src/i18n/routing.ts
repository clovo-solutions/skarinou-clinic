import { defineRouting } from "next-intl/routing";

export const locales = ["en", "el", "ru"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  // Persist the chosen language and always show a prefix (e.g. /el, /ru).
  localePrefix: "as-needed",
  localeCookie: {
    name: "NEXT_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
  },
});
