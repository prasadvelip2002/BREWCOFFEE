import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/BrewCoffee/PageShell";
import chikmagalurEstate from "@/assets/estate/chikmagalur-misty-estate.jpg";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchLogo from "@/assets/customer/brew-bunch-logo.jpg";
import brewBunchCafeStore from "@/assets/customer/brew-bunch-cafe-store.jpg";
import brewBunchNatureBanner from "@/assets/customer/brew-bunch-nature-banner.jpg";
import brewBunchClassicStudio from "@/assets/products/brew-bunch-classic-studio.jpg";
import brewBunchIyerStudio from "@/assets/products/brew-bunch-iyer-studio.jpg";
import brewBunchDipBags from "@/assets/products/brew-bunch-dip-bags.jpg";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Coffee,
  Flame,
  HeartHandshake,
  Leaf,
  Mountain,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Brew and Bunch | Sip the Brew, Taste the Bunch" },
      {
        name: "description",
        content:
          "Discover Brew and Bunch — Bangalore's filter coffee brand crafting Estate Aroma 80:20, Classic 70:30, Iyer Blend, and Black Coffee Dip Bags from AAA grade seeds.",
      },
    ],
  }),
  component: AboutPage,
});

const TIMELINE_MILESTONES = [
  {
    step: "01",
    era: "AAA Seeds",
    title: "High-Elevation Sourcing",
    desc: "Sourced from shade-grown Karnataka coffee gardens using uniform AAA grade seeds for pure, clean aroma.",
  },
  {
    step: "02",
    era: "Signature Ratios",
    title: "80:20, 70:30 & Iyer",
    desc: "Crafted into three signature filter coffee ratios—Estate Aroma, Classic, and Iyer—plus 100% Pure Arabica.",
  },
  {
    step: "03",
    era: "Dip & Sip",
    title: "Black Coffee Dip Bags",
    desc: "Freshly ground coffee sealed in single-serve sachets so you can enjoy real black coffee anywhere in 3 minutes.",
  },
  {
    step: "04",
    era: "Bangalore Fast",
    title: "Same-Day Door Delivery",
    desc: "Freshly packed royal-navy zip pouches dispatched same-day in Bangalore and within 24 hours across India.",
  },
];

const BRAND_PILLARS_CARDS = [
  {
    name: "Estate Aroma (80:20)",
    role: "AAA Grade Seeds Flagship",
    location: "80% Coffee + 20% Chicory",
    bio: "Rich mountain aroma and thick golden decoction for your everyday home filter kaapi ritual.",
    image: estateAromaHills,
  },
  {
    name: "Classic Filter (70:30)",
    role: "Bold Morning Wake-Up",
    location: "70% Coffee + 30% Chicory · ₹350",
    bio: "Designed to start your day and say bye-bye to sleep with a strong, velvety hotel-style cup.",
    image: brewBunchClassicStudio,
  },
  {
    name: "Iyer Heritage Blend",
    role: "Traditional South Indian",
    location: "Rich & Strong Filter Coffee · ₹450",
    bio: "Crafted for brass davara-tumbler froth and nostalgic pairings with warm buns and crisp rusks.",
    image: brewBunchIyerStudio,
  },
  {
    name: "Black Coffee Dip Bags",
    role: "Single-Serve Convenience",
    location: "100% Pure Roasted Coffee",
    bio: "Clean, bold black coffee in 3 minutes—no machine required, complimentary on 2-pack festive orders.",
    image: brewBunchDipBags,
  },
];

const FIVE_STEP_PROCESS = [
  {
    step: "01",
    title: "GROWN",
    desc: "Nurtured in mineral-rich highland soil under misty South Indian shade canopies.",
    icon: Leaf,
  },
  {
    step: "02",
    title: "HAND-PICKED",
    desc: "Only peak-ripe crimson coffee cherries are selectively harvested for AAA grade quality.",
    icon: HeartHandshake,
  },
  {
    step: "03",
    title: "PROCESSED",
    desc: "Washed in pure mountain spring water and sun-dried slowly on clean estate patios.",
    icon: Mountain,
  },
  {
    step: "04",
    title: "GRADED",
    desc: "Sorted as AAA grade seeds and cupped for rich aroma, body, and clean cocoa finish.",
    icon: Award,
  },
  {
    step: "05",
    title: "CRAFTED",
    desc: "Small-batch roasted, ground fresh, and sealed in royal-blue pouches for same-day Bangalore dispatch.",
    icon: Flame,
  },
];

function AboutPage() {
  return (
    <PageShell topPadding>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-espresso py-16 sm:py-24 text-white">
        <img
          src={chikmagalurEstate}
          alt="Brew and Bunch misty coffee estate hills"
          className="absolute inset-0 size-full object-cover opacity-30"
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-gold">
            <Sparkles className="size-3.5" /> SIP THE BREW · TASTE THE BUNCH
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            A Filter Coffee Brand Built to Start Your Day Right
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/85 leading-relaxed">
            Say bye-bye to sleep! Brew and Bunch crafts authentic South Indian filter coffee powders and Black Coffee Dip Bags from AAA grade seeds—delivered same-day across Bangalore.
          </p>
        </div>
      </section>

      {/* Brand Story + Café Showcase */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-5">
              <span className="eyebrow text-primary">
                @BREW.BUNCH · BANGALORE'S FILTER COFFEE BRAND
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                Unlimited Hot Beverages, Time to Sip!
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Real filter coffee should never sit stale on supermarket shelves. At Brew and Bunch, we roast AAA grade seeds in small batches and pack them in our signature royal-navy zip-lock pouches so every decoction pours rich, fragrant, and full of body.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Whether you prefer our balanced Estate Aroma (80:20), bold Classic (70:30), traditional Iyer Blend, or 3-minute Black Coffee Dip Bags, we bring café-grade filter coffee directly to your home—with Same-Day Delivery in Bangalore.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-border bg-muted p-4">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-primary">
                    AAA Grade
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Extra-Bold Selected Coffee Seeds
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-muted p-4">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-primary">
                    Same-Day
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Doorstep Delivery in Bangalore
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-border bg-card shadow-xl">
              <div className="relative aspect-video bg-espresso">
                <img
                  src={brewBunchCafeStore}
                  alt="Brew and Bunch Estate Aroma Filter Coffee featured at café counter"
                  className="size-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/95 via-espresso/60 to-transparent p-6 text-white">
                  <p className="font-display text-lg sm:text-xl font-bold">
                    Now Available: Estate Aroma, Classic &amp; Iyer
                  </p>
                  <p className="text-xs text-white/80 mt-1">
                    Loved by filter coffee drinkers across Bengaluru &amp; beyond
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-cream dark:bg-card py-14 sm:py-20 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow text-primary">HOW WE CRAFT YOUR CUP</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              The Brew and Bunch Standard
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {TIMELINE_MILESTONES.map((m) => (
              <div
                key={m.step}
                className="rounded-2xl border border-border bg-background p-5 sm:p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-primary bg-muted px-2.5 py-1 rounded-full">
                    {m.era}
                  </span>
                  <span className="font-display text-2xl font-bold text-muted-foreground/30">
                    {m.step}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Blends Showcase */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow inline-flex items-center gap-1.5 text-primary">
              <Users className="size-3.5" /> SIGNATURE RANGE
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              Every Blend Crafted for Real Filter Kaapi Lovers
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
              From morning strong 70:30 to aromatic 80:20, Iyer heritage, and quick Black Dip Bags.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {BRAND_PILLARS_CARDS.map((card) => (
              <article
                key={card.name}
                className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/4] overflow-hidden bg-muted">
                  <img
                    src={card.image}
                    alt={card.name}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-sm sm:text-lg font-bold text-foreground">
                    {card.name}
                  </h3>
                  <p className="text-[0.7rem] sm:text-xs font-semibold text-primary mt-0.5">
                    {card.role}
                  </p>
                  <p className="text-[0.65rem] text-muted-foreground mt-0.5">
                    {card.location}
                  </p>
                  <p className="hidden sm:block mt-3 text-xs text-muted-foreground leading-relaxed">
                    {card.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The 5-Step Process */}
      <section className="bg-muted dark:bg-card py-14 sm:py-20 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow text-primary">THE BREW AND BUNCH PROCESS</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              From Estate Cherry to Golden Decoction
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_STEP_PROCESS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-background p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <item.icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-primary">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-wide text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Gallery & Explore CTA */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-10">
            {[estateAromaHills, brewBunchClassicStudio, brewBunchIyerStudio, brewBunchDipBags, brewBunchNatureBanner, brewBunchLogo].map(
              (img, idx) => (
                <div
                  key={idx}
                  className="aspect-square overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={img}
                    alt={`Brew and Bunch Showcase ${idx + 1}`}
                    loading="lazy"
                    className="size-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )
            )}
          </div>

          <div className="rounded-3xl bg-espresso p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold">
                <CheckCircle2 className="size-4" /> Fresh-Roasted &amp; Ready to Brew
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                Sip the Brew, Taste the Bunch Every Morning
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-white/80">
                Same-Day Delivery in Bangalore + Buy 2 Packs &amp; Get Black Coffee Dip Bags Free!
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-bold text-espresso hover:bg-cream"
              >
                <ShoppingBag className="size-4" /> Explore Our Products
              </Link>
              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10"
              >
                <Coffee className="size-4" /> Brewing Guides <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
