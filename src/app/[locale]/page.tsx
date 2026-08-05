import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { TopCover } from "@/components/sections/top-cover";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Products } from "@/components/sections/products";
import { Team } from "@/components/sections/team";
import { Gallery } from "@/components/sections/gallery";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Booking } from "@/components/sections/booking";
import { site } from "@/lib/site";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "meta" });

  // Rich result eligibility for a local veterinary business.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: site.name,
    description: t("description"),
    url: `${site.url}/${locale}`,
    telephone: site.phoneDisplay,
    email: site.email,
    image: `${site.url}/cat-dog-hero.png`,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: "CY",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "15:00",
      },
    ],
    sameAs: [site.social.instagram, site.social.facebook, site.social.linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Sticky grayish wordmark band. */}
      <TopCover />

      {/* Everything below rides above the band (z-10) and scrolls up over it.
          The blue pitch's rounded top lets the band peek through as it rises;
          the opaque backdrop that follows keeps the sticky band hidden. */}
      <div className="relative z-10">
        {/* Gray backdrop (matches the band's lower tone) so the pitch's
            rounded top corners fill with gray instead of the page background. */}
        <div className="bg-[#DCDEE1]">
          <Hero />
        </div>
        <div className="bg-background">
          <TrustedBy />
          <About />
          <Services />
          <WhyChooseUs />
          <Products />
          <Team />
          <Gallery />
          <Testimonials />
          <FAQ />
          <Booking />
        </div>
      </div>
    </>
  );
}
