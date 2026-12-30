import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Gift, Instagram, Sparkles, Truck } from "lucide-react";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchClassicStudio from "@/assets/products/brew-bunch-classic-studio.jpg";
import brewBunchIyerStudio from "@/assets/products/brew-bunch-iyer-studio.jpg";
import brewBunchDipBags from "@/assets/products/brew-bunch-dip-bags.jpg";

const OFFER_POSTS = [
  {
    tag: "Buy 2 Packs Offer",
    title: "FREE Black Coffee Dip Bags (Worth ₹50)",
    subtitle: "Automatically unlocked in cart when you order any 2 packs.",
    image: brewBunchDipBags,
    slug: null as string | null,
    cta: "Build 2-Pack Cart",
  },
  {
    tag: "Bangalore Same-Day",
    title: "Same-Day Door Delivery in Bengaluru",
    subtitle: "Order before 2 PM for fresh local dispatch across 560xxx pincodes.",
    image: estateAromaHills,
    slug: "brew-bunch-estate-aroma-80-20",
    cta: "Order Estate Aroma",
  },
  {
    tag: "Bestseller · ₹350",
    title: "Classic 70:30 — Say Bye-Bye to Sleep!",
    subtitle: "Bold morning wake-up cup crafted for thick frothy filter kaapi.",
    image: brewBunchClassicStudio,
    slug: "brew-bunch-classic-70-30",
    cta: "Shop Classic ₹350",
  },
  {
    tag: "Heritage · ₹450",
    title: "Iyer Blend — Traditional Davara Froth",
    subtitle: "Rich South Indian roast made for morning rituals & rusk pairings.",
    image: brewBunchIyerStudio,
    slug: "brew-bunch-iyer-blend",
    cta: "Shop Iyer ₹450",
  },
];

export function InstagramOffersStrip() {
  return (
    <section className="bg-background py-14 lg:py-20 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="eyebrow inline-flex items-center gap-1.5 text-coffee dark:text-gold">
              <Sparkles className="size-3.5 text-gold" /> @BREW.BUNCH · BANGALORE SPECIALS
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold text-foreground">
              Trending Offers &amp; Filter Favorites
            </h2>
          </div>

          <a
            href="https://www.instagram.com/brew.bunch/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-border bg-card px-5 py-2.5 text-xs font-bold text-foreground hover:border-primary hover:text-primary transition-colors shadow-xs"
          >
            <Instagram className="size-4 text-accent" />
            <span>Follow @brew.bunch</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OFFER_POSTS.map((post) => {
            const cardBody = (
              <>
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-espresso/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-cream backdrop-blur-sm">
                      {post.tag.includes("Same-Day") ? (
                        <Truck className="size-3 text-gold" />
                      ) : (
                        <Gift className="size-3 text-gold" />
                      )}
                      {post.tag}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                      {post.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-primary dark:text-gold">
                  <span>{post.cta}</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </>
            );

            return post.slug ? (
              <Link
                key={post.title}
                to="/products/$slug"
                params={{ slug: post.slug }}
                className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
              >
                {cardBody}
              </Link>
            ) : (
              <Link
                key={post.title}
                to="/shop"
                search={{}}
                className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
              >
                {cardBody}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
