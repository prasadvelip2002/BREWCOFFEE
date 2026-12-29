import { Link } from "@tanstack/react-router";
import { ArrowRight, Coffee } from "lucide-react";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchCafeStore from "@/assets/customer/brew-bunch-cafe-store.jpg";
import brewBunchNatureBanner from "@/assets/customer/brew-bunch-nature-banner.jpg";
import brewBunchClassicStudio from "@/assets/products/brew-bunch-classic-studio.jpg";
import brewBunchIyerStudio from "@/assets/products/brew-bunch-iyer-studio.jpg";
import brewBunchDipBags from "@/assets/products/brew-bunch-dip-bags.jpg";

interface GalleryMoment {
  src: string;
  alt: string;
  aspect: string;
}

const COLUMN_ONE: GalleryMoment[] = [
  {
    src: brewBunchCafeStore,
    alt: "Brew and Bunch Estate Aroma Filter Coffee featured in bustling Bangalore café",
    aspect: "aspect-[4/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80",
    alt: "Warm latte art cup on wooden coffee table",
    aspect: "aspect-[4/5]",
  },
  {
    src: brewBunchClassicStudio,
    alt: "Brew and Bunch Classic 70:30 Filter Coffee Powder pouch",
    aspect: "aspect-[4/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=700&q=80",
    alt: "Cozy coffee house interior and warm espresso bar",
    aspect: "aspect-[4/5]",
  },
];

const COLUMN_TWO: GalleryMoment[] = [
  {
    src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80",
    alt: "Two cups of freshly poured café coffee",
    aspect: "aspect-[4/5]",
  },
  {
    src: estateAromaHills,
    alt: "Brew and Bunch Estate Aroma 80:20 AAA Grade Seeds pack",
    aspect: "aspect-[4/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80",
    alt: "Friends sharing coffee moments together",
    aspect: "aspect-[4/5]",
  },
  {
    src: brewBunchDipBags,
    alt: "Brew and Bunch Black Coffee Dip Bags single-serve sachets",
    aspect: "aspect-[4/4]",
  },
];

const COLUMN_THREE: GalleryMoment[] = [
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=700&q=80",
    alt: "Artisan café lounge seating and brew counter",
    aspect: "aspect-[4/5]",
  },
  {
    src: brewBunchIyerStudio,
    alt: "Brew and Bunch Iyer Blend Traditional South Indian filter coffee",
    aspect: "aspect-[4/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=700&q=80",
    alt: "Freshly brewed filter coffee pouring aroma",
    aspect: "aspect-[4/5]",
  },
  {
    src: brewBunchNatureBanner,
    alt: "Brew and Bunch Estate Aroma and Classic packs in misty plantation",
    aspect: "aspect-[4/4]",
  },
];

function MarqueeColumn({
  items,
  animationClass,
  hideOnMobile = false,
}: {
  items: GalleryMoment[];
  animationClass: string;
  hideOnMobile?: boolean;
}) {
  const repeated = [...items, ...items];
  return (
    <div className={hideOnMobile ? "hidden sm:block overflow-hidden" : "overflow-hidden"}>
      <div className={`flex flex-col gap-3.5 ${animationClass}`}>
        {repeated.map((item, idx) => (
          <div
            key={`${item.alt}-${idx}`}
            className={`group/tile relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-gold ${item.aspect}`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover/tile:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceShowcase() {
  return (
    <section className="bg-background py-14 lg:py-20 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 space-y-4">
            <span className="eyebrow inline-flex items-center gap-2 text-coffee dark:text-gold">
              <Coffee className="size-3.5 text-primary dark:text-gold" /> EXPERIENCE BREW AND BUNCH
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-foreground leading-tight uppercase">
              Time to Sip. Say Bye-Bye to Sleep.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
              Discover Brew and Bunch across Bangalore cafés, partner counters, and morning tables—serving Estate Aroma 80:20, Classic 70:30, Iyer Filter Kaapi, and Black Coffee Dip Bags.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/franchise"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs sm:text-sm font-bold text-primary-foreground hover:opacity-90 transition-all shadow-sm"
              >
                Explore Bangalore Hubs &amp; Cafés
                <ArrowRight className="size-4" />
              </Link>
              <span className="text-[0.7rem] text-muted-foreground font-medium">
                Hover gallery to pause
              </span>
            </div>
          </div>

          {/* Right 3-Column Vertical Moving Mosaic (Pauses on Hover) */}
          <div className="lg:col-span-7">
            <div className="vertical-marquee-container vertical-marquee-mask grid grid-cols-2 sm:grid-cols-3 gap-3.5 h-[430px] sm:h-[500px] overflow-hidden cursor-pointer">
              <MarqueeColumn
                items={COLUMN_ONE}
                animationClass="animate-marquee-y-up"
              />
              <MarqueeColumn
                items={COLUMN_TWO}
                animationClass="animate-marquee-y-down"
              />
              <MarqueeColumn
                items={COLUMN_THREE}
                animationClass="animate-marquee-y-up-slow"
                hideOnMobile
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
