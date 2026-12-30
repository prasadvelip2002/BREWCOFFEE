import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import { ArrowRight, CheckCircle2, Coffee, RotateCcw, ShoppingBag, Sparkles } from "lucide-react";

type StrengthChoice = "balanced" | "strong" | "traditional" | "pure";
type MethodChoice = "filter" | "dip" | "french-press";
type MilkChoice = "milk" | "black";

export function BrewFinderQuiz() {
  const { catalogProducts, addToCart } = useShop();
  const [strength, setStrength] = useState<StrengthChoice | null>(null);
  const [method, setMethod] = useState<MethodChoice | null>(null);
  const [milk, setMilk] = useState<MilkChoice | null>(null);

  const products = catalogProducts.length > 0 ? catalogProducts : PRODUCTS;

  const isComplete = Boolean(strength && method && milk);

  const getRecommendation = () => {
    if (method === "dip") {
      return {
        slug: "brew-bunch-black-coffee-dip-bags",
        reason:
          "Since you want a quick 3-minute brew without any machine, our single-serve Black Coffee Dip Bags deliver clean, aromatic black coffee anywhere.",
      };
    }
    if (milk === "black" || strength === "pure" || method === "french-press") {
      return {
        slug: "brew-bunch-pure-arabica",
        reason:
          "With zero chicory and 100% AAA Arabica beans, this single-estate reserve highlights cocoa nibs and honey sweetness cleanly in black coffee or French Press.",
      };
    }
    if (strength === "strong") {
      return {
        slug: "brew-bunch-classic-70-30",
        reason:
          "Crafted at 70% Coffee + 30% Chicory (₹350), Classic gives you that bold morning kick that cuts cleanly through hot frothy milk to say bye-bye to sleep.",
      };
    }
    if (strength === "traditional") {
      return {
        slug: "brew-bunch-iyer-blend",
        reason:
          "Our heritage Iyer Filter Coffee (₹450) produces rich temple-town decoction and velvety davara-tumbler froth.",
      };
    }
    return {
      slug: "brew-bunch-estate-aroma-80-20",
      reason:
        "Our flagship Estate Aroma (80% Coffee + 20% Chicory) from AAA grade seeds delivers balanced aroma, dark chocolate notes, and smooth golden crema.",
    };
  };

  const rec = getRecommendation();
  const matchedProduct =
    products.find((p) => p.slug === rec.slug) ?? products[0];
  const defaultVariant = matchedProduct?.variants[0] ?? {
    weight: "500 g",
    price: 350,
    mrp: 499,
  };
  const defaultGrind =
    matchedProduct?.availableGrinds[0] ?? "South Indian Filter (Medium-Fine)";

  const resetQuiz = () => {
    setStrength(null);
    setMethod(null);
    setMilk(null);
  };

  return (
    <section className="bg-cream dark:bg-card py-14 lg:py-20 border-y border-border">
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <div className="rounded-[2rem] border border-border bg-background p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
            <div>
              <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
                <Sparkles className="size-3.5" /> 30-Second Taste Matcher
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-foreground">
                Find Your Perfect Brew and Bunch Pack
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
                Pick how you take your daily coffee and we will match the ideal ratio and grind.
              </p>
            </div>
            {(strength || method || milk) && (
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <RotateCcw className="size-3.5" /> Reset Choices
              </button>
            )}
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-12 items-start">
            {/* Questions */}
            <div className="lg:col-span-7 space-y-5">
              {/* Step 1 */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                  1. What strength &amp; flavor do you prefer?
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: "balanced" as const, label: "Balanced Aroma (80:20)" },
                    { id: "strong" as const, label: "Strong Morning Kick (70:30)" },
                    { id: "traditional" as const, label: "Traditional Iyer Kaapi" },
                    { id: "pure" as const, label: "100% Pure Coffee (No Chicory)" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStrength(opt.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        strength === opt.id
                          ? "border-primary bg-primary text-primary-foreground shadow-xs"
                          : "border-border bg-card text-foreground hover:border-primary/45"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                  2. How do you brew at home or work?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: "filter" as const, label: "Brass / Steel Filter" },
                    { id: "dip" as const, label: "3-Min Mug Dip Bag" },
                    { id: "french-press" as const, label: "French Press / Espresso" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMethod(opt.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        method === opt.id
                          ? "border-primary bg-primary text-primary-foreground shadow-xs"
                          : "border-border bg-card text-foreground hover:border-primary/45"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                  3. Milk or Black?
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: "milk" as const, label: "With Hot Frothy Milk" },
                    { id: "black" as const, label: "Pure Black / Iced" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMilk(opt.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        milk === opt.id
                          ? "border-primary bg-primary text-primary-foreground shadow-xs"
                          : "border-border bg-card text-foreground hover:border-primary/45"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Recommendation Card */}
            <div className="lg:col-span-5">
              {matchedProduct && (
                <div className="rounded-2xl border border-accent/40 bg-card p-5 shadow-md space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent">
                      {isComplete ? (
                        <>
                          <CheckCircle2 className="size-3.5" /> Your Perfect Match
                        </>
                      ) : (
                        <>
                          <Coffee className="size-3.5" /> Top Pick Preview
                        </>
                      )}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {matchedProduct.blendRatio}
                    </span>
                  </div>

                  <div className="flex gap-4 items-center">
                    <img
                      src={matchedProduct.image}
                      alt={matchedProduct.name}
                      className="size-20 sm:size-24 rounded-xl object-cover border border-border shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                        {matchedProduct.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {defaultVariant.weight} · {matchedProduct.roastLevel}
                      </p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-display text-xl font-bold text-destructive dark:text-gold">
                          ₹{defaultVariant.price}
                        </span>
                        <span className="text-xs text-muted-foreground line-through">
                          ₹{defaultVariant.mrp}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {rec.reason}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          matchedProduct,
                          defaultVariant.weight,
                          defaultGrind,
                          1,
                          true
                        )
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-90 transition-opacity"
                    >
                      <ShoppingBag className="size-3.5" /> Add to Cart
                    </button>
                    <Link
                      to="/products/$slug"
                      params={{ slug: matchedProduct.slug }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-xs font-semibold text-foreground hover:border-primary transition-colors"
                    >
                      Details <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
