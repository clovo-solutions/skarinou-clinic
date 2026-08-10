/** Central place for clinic contact + brand facts reused across the site. */
export const site = {
  name: "Skárinou Veterinary",
  shortName: "Skárinou Vet",
  url: "https://skarinou-vet.example.com",
  phoneDisplay: "+357 99 920829",
  phoneHref: "+35799920829",
  whatsappHref: "+35799920829",
  email: "hello@skarinou-vet.cy",
  address: {
    street: "Kiki Efthymiou 2B",
    locality: "Skárinou",
    region: "Larnaca",
    country: "Cyprus",
    postalCode: "7731",
  },
  // Larnaca, Cyprus coordinates (approx. Skárinou village).
  geo: { lat: 34.8167, lng: 33.3667 },
  // Exact Google listing — used for the embedded map and directions link.
  maps: {
    query: "Veterinary Clinic Skarinou, Kiki Efthymiou 2B, Skarinou, Larnaca 7731, Cyprus",
  },
  social: {
    instagram: "https://www.instagram.com/skarinou_vet/",
    facebook:
      "https://www.facebook.com/p/Veterinary-clinic-skarinou-100057530585871/",
  },
} as const;

export const NAV_ITEMS = [
  { id: "services", href: "#services" },
  { id: "products", href: "/products", route: true },
  { id: "about", href: "#about" },
  { id: "team", href: "#team" },
  { id: "gallery", href: "#gallery" },
  { id: "testimonials", href: "#testimonials" },
  { id: "faq", href: "#faq" },
  { id: "contact", href: "#contact" },
] as const;
