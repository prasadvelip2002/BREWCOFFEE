import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Coffee, Droplets, Flame, Milk } from "lucide-react";

const BLEND_PROFILES = [
  {
    id: "estate-aroma",
    name: "Estate Aroma (80:20)",
    slug: "brew-bunch-estate-aroma-80-20",
    powderPerCupGrams: 8,
    waterPerCupMl: 40,
    milkPerCupMl: 110,
    steepMinutes: "12–15 mins",
  },
  {
    id: "classic",
    name: "Classic Filter (70:30)",
    slug: "brew-bunch-classic-70-30",
    powderPerCupGrams: 7.5,
    waterPerCupMl: 35,
    milkPerCupMl: 115,
    steepMinutes: "12–14 mins",
  },
  {
    id: "iyer",
    name: "Iyer Heritage Blend",
    slug: "brew-bunch-iyer-blend",
    powderPerCupGrams: 8.5,
    waterPerCupMl: 38,
    milkPerCupMl: 115,
    steepMinutes: "14–16 mins",
  },
  {
    id: "arabica",
    name: "100% Pure Arabica",
    slug: "brew-bunch-pure-arabica",
    powderPerCupGrams: 10,
    waterPerCupMl: 150,
    milkPerCupMl: 0,
    steepMinutes: "4 mins (French Press)",
  },
] as const;

export function DecoctionCalculator() {
  const [selectedBlendId, setSelectedBlendId] = useState<(typeof BLEND_PROFILES)[number]["id"]>("estate-aroma");
  const [cups, setCups] = useState(2);
  const [extraStrong, setExtraStrong] = useState(false);

  const blend =
    BLEND_PROFILES.find((b) => b.id === selectedBlendId) ?? BLEND_PROFILES[0];
  const multiplier = extraStrong ? 1.2 : 1;

  const powderGrams = Math.round(blend.powderPerCupGrams * cups * multiplier);
  const tablespoons = (powderGrams / 8).toFixed(1);
  const waterMl = Math.round(blend.waterPerCupMl * cups);
  const milkMl = Math.round(blend.milkPerCupMl * cups);

  return (
    <div className="rounded-[2rem] border border-border bg-card p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <span className="eyebrow inline-flex items-center gap-1.5 text-primary">
            <Calculator className="size-3.5" /> Interactive Filter Calculator
          </span>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-foreground">
            Perfect Decoction &amp; Milk Ratio Calculator
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Dial in your cup count for consistent South Indian filter kaapi every morning.
          </p>
        </div>

        <Link
          to="/products/$slug"
          params={{ slug: blend.slug }}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-90 shrink-0"
        >
          Shop {blend.name.split(" ")[0]} <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
              1. Select Blend
            </span>
            <div className="grid grid-cols-2 gap-2">
              {BLEND_PROFILES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBlendId(item.id)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                    selectedBlendId === item.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary/45"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
              <span>2. Number of Cups</span>
              <span className="font-mono text-sm text-primary">{cups} Cup{cups > 1 ? "s" : ""}</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={cups}
              onChange={(e) => setCups(Number(e.target.value))}
              aria-label="Number of coffee cups"
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between text-[0.65rem] text-muted-foreground mt-1">
              <span>1 Cup</span>
              <span>5 Cups</span>
              <span>10 Cups</span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3">
            <div>
              <p className="text-xs font-bold text-foreground">Extra Strong Wake-Up Strength</p>
              <p className="text-[0.68rem] text-muted-foreground">
                +20% coffee powder for thicker crema
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExtraStrong((s) => !s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                extraStrong
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {extraStrong ? "Extra Strong ON" : "Standard"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
          <div className="rounded-2xl border border-border bg-background p-4">
            <Coffee className="size-5 text-accent mb-2" />
            <p className="text-[0.68rem] uppercase tracking-wider text-muted-foreground font-semibold">
              Coffee Powder
            </p>
            <p className="font-display text-2xl font-bold text-foreground mt-0.5">
              {powderGrams} g
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              ~{tablespoons} heaped tbsp
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-4">
            <Droplets className="size-5 text-primary dark:text-gold mb-2" />
            <p className="text-[0.68rem] uppercase tracking-wider text-muted-foreground font-semibold">
              Hot Water (93°C)
            </p>
            <p className="font-display text-2xl font-bold text-foreground mt-0.5">
              {waterMl} ml
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Slow circular pour
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-4">
            <Milk className="size-5 text-secondary dark:text-gold mb-2" />
            <p className="text-[0.68rem] uppercase tracking-wider text-muted-foreground font-semibold">
              {milkMl > 0 ? "Steaming Milk" : "Serving Style"}
            </p>
            <p className="font-display text-2xl font-bold text-foreground mt-0.5">
              {milkMl > 0 ? `${milkMl} ml` : "Black"}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {milkMl > 0 ? "Froth with davara" : "Zero milk needed"}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-4">
            <Flame className="size-5 text-accent mb-2" />
            <p className="text-[0.68rem] uppercase tracking-wider text-muted-foreground font-semibold">
              Steep Time
            </p>
            <p className="font-display text-xl font-bold text-foreground mt-0.5">
              {blend.steepMinutes}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              First-press decoction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
