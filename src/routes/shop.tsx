import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/BrewCoffee/PageShell";
import {
  ProductsSection,
  type CategoryFilter,
} from "@/components/ecommerce/ProductsSection";
import {
  BlendRatioGuide,
  MarketplaceBadges,
} from "@/components/BrewCoffee/ReferenceHighlights";
import { TrustBadges } from "@/components/ecommerce/TrustBadges";
import { BrewFinderQuiz } from "@/components/BrewCoffee/BrewFinderQuiz";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchCafeStore from "@/assets/customer/brew-bunch-cafe-store.jpg";
import brewBunchTrioStudio from "@/assets/products/brew-bunch-trio-studio.jpg";
import brewBunchDipBags from "@/assets/products/brew-bunch-dip-bags.jpg";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";

const VALID_CATEGORIES = new Set<CategoryFilter>([
  "all",
  "signature",
  "pure-arabica",
  "specialty",
  "instant",
  "cold-brew",
  "combos",
]);

interface ShopSlide {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaCategory?: CategoryFilter;
  ctaTo?: "/franchise";
  badge: string;
  caption: string;
  image: string;
  fit: "cover" | "studio";
  objectPos?: string;
}

const SHOP_SLIDES: ShopSlide[] = [
  {
    eyebrow: "AAA GRADE SEEDS · 80:20 BLEND",
    title: "Estate Aroma Filter Coffee Powder",
    subtitle:
      "Hand-selected AAA grade seeds blended 80% coffee + 20% chicory for rich estate aroma and smooth golden decoction.",
    ctaLabel: "Shop Filter Coffee",
    ctaCategory: "signature",
    badge: "Same-Day Bangalore Delivery",
    caption: "Brew and Bunch Estate Aroma 80:20",
    image: estateAromaHills,
    fit: "cover",
    objectPos: "object-center",
  },
  {
    eyebrow: "SIP THE BREW, TASTE THE BUNCH",
    title: "Estate Aroma, Classic 70:30 & Iyer",
    subtitle:
      "Buy 2 packs and get Black Coffee Dip Bags worth ₹50 FREE! Freshly packed royal navy aroma-lock pouches.",
    ctaLabel: "Explore All Blends",
    ctaCategory: "all",
    badge: "Free Dip Bags on 2 Packs",
    caption: "Royal Navy Filter Coffee Range",
    image: brewBunchTrioStudio,
    fit: "studio",
  },
  {
    eyebrow: "BANGALORE'S FAVORITE FILTER COFFEE",
    title: "Now Available Across Cafés & Homes",
    subtitle:
      "Start your day & say bye-bye to sleep with real South Indian filter coffee delivered fresh across Bengaluru.",
    ctaLabel: "Explore Cafés & Hubs",
    ctaTo: "/franchise",
    badge: "@brew.bunch",
    caption: "Brew and Bunch Café Showcase",
    image: brewBunchCafeStore,
    fit: "cover",
    objectPos: "object-center",
  },
  {
    eyebrow: "DIP & SIP · ZERO MACHINE NEEDED",
    title: "Black Coffee Dip Bags in 3 Minutes",
    subtitle:
      "Single-serve 100% pure coffee steep bags for your office desk, workouts, and travel mornings.",
    ctaLabel: "Shop Black Coffee Dip Bags",
    ctaCategory: "cold-brew",
    badge: "New Launch",
    caption: "Brew and Bunch Black Coffee Dip Bags",
    image: brewBunchDipBags,
    fit: "studio",
  },
];

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { category?: CategoryFilter } => {
    const raw = typeof search["category"] === "string" ? search["category"] : undefined;
    if (raw && VALID_CATEGORIES.has(raw as CategoryFilter)) {
      return { category: raw as CategoryFilter };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Shop Filter Coffee, Dip Bags & Brassware | Brew and Bunch" },
      {
        name: "description",
        content:
          "Browse all Brew and Bunch blends: Estate Aroma 80:20, Classic 70:30, Iyer Blend, Black Coffee Dip Bags, Pure Arabica & Brass Filter Sets.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { category } = Route.useSearch();
  const [active, setActive] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(
    category ?? "all"
  );

  useEffect(() => {
    setSelectedCategory(category ?? "all");
  }, [category]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SHOP_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SHOP_SLIDES[active] ?? SHOP_SLIDES[0]!;

  const handleHeroCta = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    const el = document.getElementById("products");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <PageShell topPadding>
      {/* Shop Promotional Hero Carousel (Balanced Responsive Split Showcase) */}
      <section className="relative overflow-hidden bg-espresso border-b border-gold/20 text-cream">
        {/* Subtle decorative botanical glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Copy & Controls */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-gold px-3 py-1 text-[0.62rem] sm:text-xs font-bold uppercase tracking-wider text-gold-foreground shadow-xs">
                  {slide.badge}
                </span>
                <span className="text-[0.65rem] sm:text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {slide.eyebrow}
                </span>
              </div>

              <h1 className="mt-4 font-display text-2xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.12] tracking-tight text-cream">
                {slide.title}
              </h1>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-cream/80 max-w-xl">
                {slide.subtitle}
              </p>

              <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
                {slide.ctaTo ? (
                  <Link
                    to={slide.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs sm:text-sm font-bold text-gold-foreground shadow-gold transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    <ShoppingBag className="size-4" />
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleHeroCta(slide.ctaCategory ?? "all")}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs sm:text-sm font-bold text-gold-foreground shadow-gold transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    <ShoppingBag className="size-4" />
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="size-4" />
                  </button>
                )}

                <Link
                  to="/recipes"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/8 px-5 py-3 text-xs sm:text-sm font-semibold text-cream hover:border-gold hover:text-gold transition-colors"
                >
                  Brewing Guides
                </Link>
              </div>

              {/* Clean Responsive Slide Controls (Works smoothly on Mobile & Desktop without overlapping text) */}
              <div className="mt-7 flex items-center gap-4 pt-4 border-t border-cream/15">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActive((prev) => (prev - 1 + SHOP_SLIDES.length) % SHOP_SLIDES.length)
                    }
                    aria-label="Previous slide"
                    className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-cream/25 bg-cream/8 text-cream hover:border-gold hover:text-gold transition-colors"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive((prev) => (prev + 1) % SHOP_SLIDES.length)}
                    aria-label="Next slide"
                    className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-cream/25 bg-cream/8 text-cream hover:border-gold hover:text-gold transition-colors"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {SHOP_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        active === i
                          ? "w-7 bg-gold"
                          : "w-2 bg-cream/35 hover:bg-cream/65"
                      }`}
                    />
                  ))}
                </div>

                <span className="ml-auto text-xs font-medium text-cream/60">
                  {active + 1} / {SHOP_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Right Cleanly Proportioned Showcase Image Frame (Zero stretching / clipping) */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none overflow-hidden rounded-2xl sm:rounded-3xl border border-gold/25 bg-[#FAF6EE] shadow-2xl aspect-[5/4] sm:aspect-[4/3]">
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.title}
                  className={`size-full transition-all duration-500 ${
                    slide.fit === "studio"
                      ? "object-contain p-2 sm:p-3"
                      : `object-cover ${slide.objectPos ?? "object-center"}`
                  }`}
                />
                <span className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 rounded-full bg-espresso/85 px-3 py-1 text-[0.65rem] sm:text-xs font-semibold text-cream backdrop-blur-sm border border-gold/25">
                  {slide.caption}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustBadges />
      <ProductsSection initialCategory={selectedCategory} />
      <BrewFinderQuiz />
      <BlendRatioGuide />
      <MarketplaceBadges />
    </PageShell>
  );
}
