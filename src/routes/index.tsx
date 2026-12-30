import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/BrewCoffee/PageShell";
import { Hero } from "@/components/BrewCoffee/Hero";
import {
  About,
  Contact,
  Faq,
  Testimonials,
} from "@/components/BrewCoffee/sections";
import {
  BlendRatioGuide,
  PartnerShowcaseBanner,
} from "@/components/BrewCoffee/ReferenceHighlights";
import { ExperienceShowcase } from "@/components/BrewCoffee/ExperienceShowcase";
import { SipOfHeavenBanner } from "@/components/BrewCoffee/SipOfHeavenBanner";
import { BrewFinderQuiz } from "@/components/BrewCoffee/BrewFinderQuiz";
import { InstagramOffersStrip } from "@/components/BrewCoffee/InstagramOffersStrip";
import { ProductsSection } from "@/components/ecommerce/ProductsSection";
import { TrustBadges } from "@/components/ecommerce/TrustBadges";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brew and Bunch | Filter Coffee Powder — Sip the Brew, Taste the Bunch" },
      {
        name: "description",
        content:
          "Shop Brew and Bunch Filter Coffee Powder online — Estate Aroma 80:20, Classic 70:30, Iyer Blend & Black Coffee Dip Bags. AAA Grade Seeds with Same-Day Delivery in Bangalore.",
      },
      { property: "og:title", content: "Brew and Bunch | Real Filter Coffee Has Arrived" },
      {
        property: "og:description",
        content:
          "Sip the brew, taste the bunch! Start your day & say bye-bye to sleep with Brew and Bunch Filter Coffee Powder. Buy 2 packs & get Dip Bags free.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OnlineStore",
          name: "Brew and Bunch",
          description:
            "Filter Coffee Powder — Estate Aroma 80:20, Classic 70:30, Iyer Blend & Black Coffee Dip Bags. Sip the brew, taste the bunch.",
          telephone: "+919739691331",
          email: "hello@brewandbunch.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <TrustBadges />
      <ProductsSection limit={5} showExploreAll />
      <BrewFinderQuiz />
      <SipOfHeavenBanner />
      <BlendRatioGuide />
      <InstagramOffersStrip />
      <About />
      <ExperienceShowcase />
      <PartnerShowcaseBanner />
      <Testimonials />
      <Faq />
      <Contact />
    </PageShell>
  );
}
