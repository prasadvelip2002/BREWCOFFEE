import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Truck } from "lucide-react";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchNatureBanner from "@/assets/customer/brew-bunch-nature-banner.jpg";
import brewBunchCafeStore from "@/assets/customer/brew-bunch-cafe-store.jpg";

const HERO_VISUALS = [
  {
    src: estateAromaHills,
    alt: "Brew and Bunch Estate Aroma 80:20 Filter Coffee Powder in misty hills with steaming cup",
    badge: "AAA Grade Seeds · 80:20",
  },
  {
    src: brewBunchNatureBanner,
    alt: "Brew and Bunch Estate Aroma and Classic Filter Coffee Pouches on estate wooden table",
    badge: "Estate Aroma & Classic",
  },
  {
    src: brewBunchCafeStore,
    alt: "Brew and Bunch Filter Coffee now available in Bangalore cafés and stores",
    badge: "Bangalore Café Favorite",
  },
];

export function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_VISUALS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  const currentSlide = HERO_VISUALS[slideIdx] ?? HERO_VISUALS[0]!;

  return (
    <section
      id="home"
      className="relative mt-[98px] sm:mt-[106px] overflow-hidden bg-blush border-b border-border"
    >
      <div className="relative min-h-[470px] sm:min-h-[530px] lg:min-h-[590px] flex items-end lg:items-center bg-cream dark:bg-espresso">
        {/* Right-Side Brand Visual Showcase */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] h-full overflow-hidden">
          {HERO_VISUALS.map((item, idx) => (
            <img
              key={item.alt}
              src={item.src}
              alt={item.alt}
              className={`absolute inset-0 size-full object-cover transition-all duration-1000 ${
                idx === slideIdx
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105 pointer-events-none"
              }`}
            />
          ))}
        </div>

        {/* Crisp Feathered Left Scrim Only (Leaves Right Half Visual Clear) */}
        <div className="hidden lg:block absolute inset-0 bg-hero-overlay pointer-events-none" />
        <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-background/95 via-background/68 to-transparent pointer-events-none" />

        {/* Subtle Botanical Coffee Branch Watermark on Left Edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 320"
          className="pointer-events-none hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-[82%] w-auto text-coffee/18 dark:text-gold/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M18 300 C42 220, 48 140, 26 20" />
          <path d="M36 220 C85 200, 122 220, 134 252 C92 256, 56 244, 36 220 Z" />
          <path d="M40 155 C94 128, 138 146, 152 178 C108 186, 66 176, 40 155 Z" />
          <path d="M35 90 C84 62, 122 76, 132 108 C92 114, 56 106, 35 90 Z" />
          <circle cx="52" cy="184" r="6" fill="currentColor" fillOpacity="0.25" />
          <circle cx="48" cy="122" r="5" fill="currentColor" fillOpacity="0.25" />
        </svg>

        {/* Crisp Editorial Content */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 pt-24 pb-10 sm:py-20 lg:px-14">
          <div className="max-w-xl">
            <span className="eyebrow inline-flex items-center gap-2 text-coffee dark:text-rose tracking-[0.22em]">
              <Sparkles className="size-3.5 text-gold" />
              AAA GRADE SEEDS · SIP THE BREW, TASTE THE BUNCH
            </span>

            <h1 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-foreground">
              Real Filter Coffee Has Arrived in Your Cup
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-md">
              A filter coffee brand to start your day &amp; say bye-bye to sleep! Freshly roasted Estate Aroma 80:20, Classic 70:30, Iyer Blend &amp; Black Coffee Dip Bags.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-card/85 px-3.5 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm">
              <Truck className="size-3.5 text-gold" />
              <span>Same-Day Delivery in Bangalore · Buy 2 Packs, Get Dip Bags Free!</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-primary-foreground hover:opacity-95 transition-all shadow-md"
              >
                Explore Our Coffees
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/products/$slug"
                params={{ slug: "brew-bunch-estate-aroma-80-20" }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/80 px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-foreground backdrop-blur-sm hover:border-primary transition-all"
              >
                Shop Estate Aroma 80:20
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Slide Switcher Dots & Active Tag */}
        <div className="absolute top-4 right-4 sm:top-5 sm:right-6 z-10 flex items-center gap-2.5">
          <span className="rounded-full bg-card/88 px-3 py-1.5 text-[0.68rem] font-semibold text-foreground backdrop-blur-md border border-border shadow-sm">
            {currentSlide.badge}
          </span>
          <div className="flex items-center gap-1.5 rounded-full bg-card/85 px-2.5 py-1.5 backdrop-blur-md border border-border shadow-sm">
            {HERO_VISUALS.map((item, idx) => (
              <button
                key={item.badge}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Show ${item.badge}`}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? "w-5 bg-primary dark:bg-gold" : "w-2 bg-muted-foreground/35"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
