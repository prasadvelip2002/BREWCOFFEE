import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import brewBunchNatureBanner from "@/assets/customer/brew-bunch-nature-banner.jpg";

/**
 * Full-width editorial split showcase for Brew and Bunch:
 * - Left: calm woven botanical-ivory panel, two coffee-bean mark, airy copy, clean BUY NOW CTA
 * - Right: full-bleed Brew and Bunch royal navy pouches & steaming cup against misty plantations
 */
export function SipOfHeavenBanner() {
  return (
    <section
      aria-label="Sip the Brew, Taste the Bunch — Brew and Bunch Showcase"
      className="relative w-full overflow-hidden border-y border-border/70 bg-botanical-lattice"
    >
      <div className="mx-auto grid max-w-[1520px] lg:h-[460px] lg:grid-cols-12 xl:h-[490px]">
        {/* Left column: Minimalist editorial block */}
        <div className="relative z-10 flex items-center bg-botanical-lattice px-6 py-12 sm:px-12 lg:col-span-6 lg:justify-center lg:px-14 xl:px-20">
          <div className="w-full max-w-md">
            {/* Signature two-coffee-bean accent */}
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="relative inline-block h-3.5 w-5 -rotate-12 overflow-hidden rounded-full bg-secondary shadow-xs">
                <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rotate-12 bg-background/65" />
              </span>
              <span className="relative inline-block h-3.5 w-5 rotate-12 overflow-hidden rounded-full bg-gold shadow-xs">
                <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 -rotate-12 bg-background/65" />
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.06em] text-foreground sm:text-3xl lg:text-[2.25rem]">
              Sip the Brew, Taste the Bunch
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-[0.98rem]">
              Crafted from AAA grade coffee seeds for unlimited hot beverages and bright mornings—delivered fresh across Bangalore the same day and pan-India.
            </p>

            <div className="mt-7">
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground shadow-sm transition-all hover:brightness-110 active:scale-[0.98]"
              >
                Buy Now <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right column: Unclipped Brew and Bunch visual smoothly feathered into left canvas */}
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:h-full">
          <img
            src={brewBunchNatureBanner}
            alt="Brew and Bunch Estate Aroma and Classic royal blue filter coffee pouches with steaming cup in the hills"
            className="h-full w-full object-cover object-[center_52%] lg:absolute lg:inset-0 dark:brightness-95"
            loading="lazy"
          />

          {/* Smooth horizontal feathered blend on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-background via-background/65 to-transparent lg:block xl:w-32"
          />

          {/* Smooth top feathered blend on mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-background to-transparent lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}
