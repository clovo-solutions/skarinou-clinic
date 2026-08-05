/** Central place for clinic contact + brand facts reused across the site. */
export const site = {
  name: "Skárinou Veterinary",
  shortName: "Skárinou Vet",
  url: "https://skarinou-vet.example.com",
  phoneDisplay: "+357 24 000 000",
  phoneHref: "+35724000000",
  whatsappHref: "+35799000000",
  email: "hello@skarinou-vet.cy",
  address: {
    street: "Old Skárinou Road 12",
    locality: "Skárinou",
    region: "Larnaca",
    country: "Cyprus",
    postalCode: "7737",
  },
  // Larnaca, Cyprus coordinates (approx. Skárinou village).
  geo: { lat: 34.8167, lng: 33.3667 },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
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
