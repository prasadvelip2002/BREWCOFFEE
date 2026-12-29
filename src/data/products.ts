import type { Product, Coupon, GrindType } from "@/types/ecommerce";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchCafeStore from "@/assets/customer/brew-bunch-cafe-store.jpg";
import brewBunchNatureBanner from "@/assets/customer/brew-bunch-nature-banner.jpg";
import brewBunchClassicStudio from "@/assets/products/brew-bunch-classic-studio.jpg";
import brewBunchIyerStudio from "@/assets/products/brew-bunch-iyer-studio.jpg";
import brewBunchDipBags from "@/assets/products/brew-bunch-dip-bags.jpg";
import brewBunchTrioStudio from "@/assets/products/brew-bunch-trio-studio.jpg";
import instantJarStudio from "@/assets/products/instant-jar-studio.jpg";
import brassFilterStudio from "@/assets/products/brass-filter-studio.jpg";
import chikmagalurEstate from "@/assets/estate/chikmagalur-misty-estate.jpg";
import filterKaapiPour from "@/assets/recipes/filter-kaapi-pour.jpg";
import icedCoffeeMocha from "@/assets/recipes/iced-coffee-mocha.jpg";
import artisanRoasting from "@/assets/blogs/artisan-drum-roasting.jpg";
import coffeeGrindMethods from "@/assets/blogs/coffee-grind-methods.jpg";

export const DEFAULT_GRINDS: GrindType[] = [
  "South Indian Filter (Medium-Fine)",
  "Whole Beans",
  "French Press / Cold Brew (Coarse)",
  "Espresso / Moka Pot (Fine)",
];

export const PRODUCTS: Product[] = [
  {
    id: "brew-bunch-estate-aroma-80-20",
    name: "Brew and Bunch Estate Aroma Filter Coffee",
    slug: "brew-bunch-estate-aroma-80-20",
    subtitle: "Coffee 80% + Chicory 20% · AAA Grade Seeds",
    description:
      "Our signature royal-blue pouch blend crafted from AAA grade seeds harvested in misty highland coffee gardens. Blended at 80% coffee and 20% roasted chicory for an unmistakable estate aroma, thick golden decoction, and rich smooth finish.",
    notes: ["Dark Chocolate", "Roasted Almond", "Velvet Caramel"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,000 - 4,500 ft",
    origin: "Karnataka Highlands · Roasted for Bangalore",
    blendRatio: "Coffee 80% + Chicory 20%",
    variants: [
      { weight: "250 g", price: 210, mrp: 310 },
      { weight: "500 g", price: 390, mrp: 560 },
      { weight: "1 kg", price: 740, mrp: 1080 },
      { weight: "20 g Trial", price: 10, mrp: 20 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: estateAromaHills,
    badge: "AAA Grade Seeds",
    rating: 4.9,
    reviewsCount: 248,
    inStock: true,
    category: "signature",
  },
  {
    id: "brew-bunch-classic-70-30",
    name: "Brew and Bunch Classic Filter Coffee Powder",
    slug: "brew-bunch-classic-70-30",
    subtitle: "Coffee 70% + Chicory 30% · Rich & Strong Filter Coffee",
    description:
      "Crafted for true South Indian filter coffee lovers who want a bold morning wake-up cup and say bye-bye to sleep. Thick crema and robust decoction that pairs effortlessly with hot frothy milk.",
    notes: ["Bold Roast", "Caramelized Sugar", "Rich Aroma"],
    roastLevel: "Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 1,
    elevation: "3,800 - 4,200 ft",
    origin: "South India Estates · Same-Day Bangalore",
    blendRatio: "Coffee 70% + Chicory 30%",
    variants: [
      { weight: "500 g", price: 350, mrp: 499 },
      { weight: "250 g", price: 190, mrp: 270 },
      { weight: "1 kg", price: 660, mrp: 950 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: brewBunchClassicStudio,
    badge: "Bestseller · ₹350",
    rating: 4.9,
    reviewsCount: 312,
    inStock: true,
    category: "signature",
  },
  {
    id: "brew-bunch-iyer-blend",
    name: "Brew and Bunch Iyer Filter Coffee Powder",
    slug: "brew-bunch-iyer-blend",
    subtitle: "Traditional South Indian Temple-Style Reserve",
    description:
      "Our heritage Iyer roast crafted for authentic brass-filter decoctions with deep roasted sweetness, rich body, and nostalgic aroma—perfect for morning filter kaapi and evening rusk pairings.",
    notes: ["Toasted Cocoa", "Spiced Jaggery", "Silky Crema"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,200 ft",
    origin: "Highland Estate Reserve, Karnataka",
    blendRatio: "Signature Traditional Iyer Roast",
    variants: [
      { weight: "500 g", price: 450, mrp: 620 },
      { weight: "250 g", price: 240, mrp: 340 },
      { weight: "1 kg", price: 860, mrp: 1190 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: brewBunchIyerStudio,
    badge: "Heritage Reserve",
    rating: 5.0,
    reviewsCount: 186,
    inStock: true,
    category: "signature",
  },
  {
    id: "brew-bunch-black-coffee-dip-bags",
    name: "Brew and Bunch Black Coffee Dip Bags",
    slug: "brew-bunch-black-coffee-dip-bags",
    subtitle: "Single-Serve Steep Sachets · Steep in 3 Mins, Zero Machine",
    description:
      "Freshly ground 100% pure coffee sealed in convenient single-serve dip bags. Simply steep in hot or chilled water for an aromatic black coffee cup at your desk, gym, or while travelling.",
    notes: ["Dark Cocoa", "Clean Finish", "Zero Bitterness"],
    roastLevel: "Medium Roast",
    aromaScore: 5,
    bodyScore: 4,
    acidityScore: 3,
    elevation: "4,200 ft",
    origin: "Single-Origin Estate Lots",
    blendRatio: "100% Pure Roasted Coffee",
    variants: [
      { weight: "Box of 10 Bags", price: 199, mrp: 280 },
      { weight: "Box of 20 Bags", price: 375, mrp: 520 },
      { weight: "Trial Pack (2 Bags)", price: 50, mrp: 80 },
    ],
    availableGrinds: ["French Press / Cold Brew (Coarse)"],
    image: brewBunchDipBags,
    badge: "Dip & Sip",
    rating: 4.9,
    reviewsCount: 142,
    inStock: true,
    category: "cold-brew",
  },
  {
    id: "brew-bunch-pure-arabica",
    name: "Brew and Bunch 100% Pure Arabica Estate",
    slug: "brew-bunch-pure-arabica",
    subtitle: "100% Pure Arabica · Zero Chicory · Shade-Grown",
    description:
      "Crafted for coffee purists who love clean black coffee, French Press, Moka Pot, or delicate milk brews. Handpicked AAA Arabica beans roasted in small batches for cocoa nib and honey notes.",
    notes: ["Cacao Nibs", "Roasted Hazelnut", "Honey Finish"],
    roastLevel: "Medium Roast",
    aromaScore: 5,
    bodyScore: 4,
    acidityScore: 3,
    elevation: "4,300 - 4,600 ft",
    origin: "Western Ghats Shade Estates",
    blendRatio: "100% Pure AAA Arabica",
    variants: [
      { weight: "250 g", price: 260, mrp: 380 },
      { weight: "500 g", price: 480, mrp: 699 },
      { weight: "1 kg", price: 890, mrp: 1320 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: brewBunchTrioStudio,
    badge: "100% Pure Coffee",
    rating: 4.9,
    reviewsCount: 164,
    inStock: true,
    category: "pure-arabica",
  },
  {
    id: "brew-bunch-aaa-specialty-nuggets",
    name: "Brew and Bunch AAA Grade Specialty Nuggets",
    slug: "brew-bunch-aaa-specialty-nuggets",
    subtitle: "Extra Bold Screen 19 Beans · Master Roaster Selection",
    description:
      "Our highest-grade specialty selection featuring uniform extra-bold AAA coffee seeds slow-roasted to highlight baker's chocolate, roasted pecans, and a lingering velvety crema.",
    notes: ["Dark Cocoa", "Spiced Maple", "Roasted Pecans"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,400 ft",
    origin: "High-Altitude Karnataka Estates",
    blendRatio: "100% Hand-Sorted AAA Grade Seeds",
    variants: [
      { weight: "250 g", price: 290, mrp: 420 },
      { weight: "500 g", price: 540, mrp: 790 },
      { weight: "1 kg", price: 990, mrp: 1490 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: brewBunchNatureBanner,
    badge: "Specialty Grade AAA",
    rating: 5.0,
    reviewsCount: 96,
    inStock: true,
    category: "specialty",
  },
  {
    id: "brew-bunch-trio-combo-pack",
    name: "Brew and Bunch Buy-2 Family Pack + Dip Bags",
    slug: "brew-bunch-trio-combo-pack",
    subtitle: "2 × 500g Pouches + Complimentary Black Coffee Dip Bags",
    description:
      "Our signature Bangalore household combo! Includes two 500g nitrogen-flushed aroma-lock pouches (Estate Aroma 80:20 + Classic 70:30) plus complimentary Black Coffee Dip Bags worth ₹50.",
    notes: ["Dark Chocolate", "Smooth Cream", "Roasted Nut"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,000 ft",
    origin: "Karnataka Highlands · Bangalore Dispatch",
    blendRatio: "80:20 Estate Aroma + 70:30 Classic",
    variants: [
      { weight: "1 kg (2 × 500g + Gift)", price: 710, mrp: 1099 },
      { weight: "2 kg (4 × 500g + Gift)", price: 1360, mrp: 2150 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: brewBunchTrioStudio,
    badge: "Free Dip Bags Inside",
    rating: 5.0,
    reviewsCount: 224,
    inStock: true,
    category: "combos",
  },
  {
    id: "brew-bunch-brass-combo-kit",
    name: "Brew and Bunch Brass Filter & Davara Set + 500g Coffee",
    slug: "brew-bunch-brass-filter-set-combo",
    subtitle: "Authentic Pure Brass Brewing Set + Estate Aroma 500g",
    description:
      "Brew authentic South Indian filter kaapi at home. Includes a heavy-gauge pure brass traditional drip filter (brews 2-4 cups), brass davara & tumbler, plus a 500g pouch of Estate Aroma 80:20.",
    notes: ["Traditional Heritage", "Pure Heavy Brass", "Gift Ready"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,100 ft",
    origin: "Bangalore & Karnataka Craft",
    blendRatio: "Brass Kit + 80:20 Blend",
    variants: [
      { weight: "Kit + 500g Coffee", price: 1290, mrp: 1899 },
      { weight: "Kit + 1kg Coffee", price: 1590, mrp: 2399 },
    ],
    availableGrinds: [
      "South Indian Filter (Medium-Fine)",
      "Whole Beans",
    ],
    image: brassFilterStudio,
    badge: "Heritage Gift Box",
    rating: 4.9,
    reviewsCount: 78,
    inStock: true,
    category: "combos",
  },
  {
    id: "brew-bunch-instant-gold",
    name: "Brew and Bunch Freeze-Dried Instant Coffee",
    slug: "brew-bunch-instant-coffee",
    subtitle: "100% Pure Arabica Crystals · Ready in 10 Seconds",
    description:
      "Micro-ground freeze-dried crystals crafted from shade-grown Arabica. Dissolves smoothly in hot or chilled milk and water—ideal for unlimited hot beverages anytime.",
    notes: ["Velvet Cocoa", "Roasted Hazelnut", "Clean Finish"],
    roastLevel: "Medium Roast",
    aromaScore: 5,
    bodyScore: 4,
    acidityScore: 2,
    elevation: "4,100 ft",
    origin: "Karnataka Estate Reserve",
    blendRatio: "100% Pure Freeze-Dried Arabica",
    variants: [
      { weight: "100 g Glass Jar", price: 285, mrp: 420 },
      { weight: "200 g Refill Pouch", price: 495, mrp: 750 },
    ],
    availableGrinds: ["Whole Beans"],
    image: instantJarStudio,
    badge: "Instant Gold",
    rating: 4.8,
    reviewsCount: 118,
    inStock: true,
    category: "instant",
  },
];

export interface ProductGallerySlide {
  url: string;
  label: string;
}

/** Returns 4 deduplicated product angles (front, detail/pack, brew cup, estate/roast) for product galleries. */
export function getProductGallery(product: Product): ProductGallerySlide[] {
  const candidatesByCategory: Record<Product["category"], ProductGallerySlide[]> = {
    signature: [
      { url: product.image, label: "Front Pack" },
      { url: brewBunchNatureBanner, label: "Estate Table" },
      { url: filterKaapiPour, label: "Brewed Kaapi" },
      { url: brewBunchCafeStore, label: "Bangalore Café" },
    ],
    "pure-arabica": [
      { url: product.image, label: "Front Pack" },
      { url: estateAromaHills, label: "Estate Aroma" },
      { url: artisanRoasting, label: "Small-Batch Roast" },
      { url: chikmagalurEstate, label: "Coffee Hills" },
    ],
    specialty: [
      { url: product.image, label: "Estate Banner" },
      { url: brewBunchTrioStudio, label: "Range Lineup" },
      { url: artisanRoasting, label: "AAA Drum Roast" },
      { url: coffeeGrindMethods, label: "Grind Profiles" },
    ],
    instant: [
      { url: product.image, label: "Crystal Jar" },
      { url: brewBunchClassicStudio, label: "Classic Pouch" },
      { url: artisanRoasting, label: "Freeze-Dried Roast" },
      { url: chikmagalurEstate, label: "Coffee Estates" },
    ],
    "cold-brew": [
      { url: product.image, label: "Dip Bag Pack" },
      { url: icedCoffeeMocha, label: "Chilled Pour" },
      { url: coffeeGrindMethods, label: "Steep Grind" },
      { url: brewBunchCafeStore, label: "Café Serve" },
    ],
    combos: [
      { url: product.image, label: "Combo Pack" },
      { url: filterKaapiPour, label: "Frothy Kaapi" },
      { url: brewBunchDipBags, label: "Black Dip Bags" },
      { url: estateAromaHills, label: "AAA Estate Pack" },
    ],
  };

  const extraPool: ProductGallerySlide[] = [
    { url: estateAromaHills, label: "Estate Aroma" },
    { url: brewBunchClassicStudio, label: "Classic Pack" },
    { url: filterKaapiPour, label: "Brewed Cup" },
    { url: brewBunchIyerStudio, label: "Iyer Pack" },
    { url: artisanRoasting, label: "Drum Roast" },
    { url: chikmagalurEstate, label: "Coffee Estate" },
  ];

  const customSlides: ProductGallerySlide[] = (product.gallery ?? []).map((url, idx) => ({
    url,
    label: idx === 0 ? "Front View" : `View ${idx + 1}`,
  }));

  const combined = [...customSlides, ...candidatesByCategory[product.category], ...extraPool];
  const unique: ProductGallerySlide[] = [];
  const seen = new Set<string>();

  for (const slide of combined) {
    if (!slide.url || seen.has(slide.url)) continue;
    seen.add(slide.url);
    unique.push(slide);
    if (unique.length === 4) break;
  }

  return unique;
}

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: "FESTIVE35",
    discountPercent: 10,
    minOrder: 400,
    description: "Extra 10% OFF on Festive orders above ₹400",
  },
  {
    code: "FIRSTSIP",
    discountPercent: 15,
    minOrder: 500,
    description: "15% Welcome discount — Sip the brew, taste the bunch!",
  },
  {
    code: "BREWBUNCH",
    discountPercent: 20,
    minOrder: 999,
    description: "Flat 20% OFF on orders above ₹999",
  },
];
