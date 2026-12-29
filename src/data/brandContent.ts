import type {
  BrewRecipe,
  JournalArticle,
  ProductReviewItem,
  StoreOutletItem,
} from "@/types/ecommerce";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchCafeStore from "@/assets/customer/brew-bunch-cafe-store.jpg";
import brewBunchNatureBanner from "@/assets/customer/brew-bunch-nature-banner.jpg";
import brewBunchClassicStudio from "@/assets/products/brew-bunch-classic-studio.jpg";
import brewBunchIyerStudio from "@/assets/products/brew-bunch-iyer-studio.jpg";
import brewBunchDipBags from "@/assets/products/brew-bunch-dip-bags.jpg";

export const SHOP_CATEGORIES = [
  {
    id: "signature" as const,
    title: "Filter Coffee Powder",
    subtitle: "Estate Aroma 80:20, Classic 70:30 & Iyer",
    badge: "Most Popular",
    image: brewBunchClassicStudio,
  },
  {
    id: "pure-arabica" as const,
    title: "100% Pure Arabica",
    subtitle: "Zero Chicory AAA Grade Lots",
    badge: "Purist Reserve",
    image: estateAromaHills,
  },
  {
    id: "instant" as const,
    title: "Instant Coffee",
    subtitle: "Freeze-Dried Arabica Crystals",
    badge: "10-Sec Brew",
    image: brewBunchIyerStudio,
  },
  {
    id: "cold-brew" as const,
    title: "Black Coffee Dip Bags",
    subtitle: "Single-Serve Steep Sachets",
    badge: "Dip & Sip",
    image: brewBunchDipBags,
  },
  {
    id: "specialty" as const,
    title: "AAA Grade Seeds",
    subtitle: "Estate Aroma Extra Bold Lots",
    badge: "AAA Grade",
    image: brewBunchNatureBanner,
  },
  {
    id: "combos" as const,
    title: "Combos & Brassware",
    subtitle: "Buy-2 Packs + Free Dip Bags & Brass Sets",
    badge: "Value Packs",
    image: brewBunchCafeStore,
  },
];

export const BREW_RECIPES: BrewRecipe[] = [
  {
    id: "south-indian-brass-filter",
    title: "Authentic Bangalore Brass Filter Kaapi",
    method: "Traditional Brass / Steel Drip Filter",
    prepTime: "15 mins",
    difficulty: "Classic",
    ratio: "3 tbsp (24g) coffee · 120ml boiling water",
    recommendedBlend: "Brew and Bunch Estate Aroma (80:20)",
    description:
      "The timeless South Indian ritual. Slow percolation builds a thick, velvety decoction that blooms into a rich golden foam when poured between the brass davara and tumbler.",
    steps: [
      "Add 3 heaped tablespoons of Brew and Bunch Estate Aroma (80:20) into the upper perforated chamber and lightly level with the plunger—do not press tightly.",
      "Pour 120ml of freshly boiled water (93°C) slowly in a circular motion over the plunger and cover with the lid.",
      "Let it steep undisturbed for 12–15 minutes until rich, dark first-press decoction collects in the lower chamber.",
      "Mix 35ml of hot decoction with 120ml of steaming full-cream milk and raw sugar or jaggery to taste.",
      "Pour back and forth between the davara and tumbler 4–5 times from a height to create the signature frothy crown.",
    ],
    proTip:
      "Always use the first-press decoction for morning kaapi; save any second-press for iced milk coffee later in the day.",
  },
  {
    id: "iyer-style-degree-froth",
    title: "Traditional Iyer Filter Kaapi & Rusk Pairing",
    method: "High-Aeration Davara Pour",
    prepTime: "12 mins",
    difficulty: "Classic",
    ratio: "30ml decoction · 130ml rich farm milk",
    recommendedBlend: "Brew and Bunch Iyer Blend",
    description:
      "Inspired by classic Bangalore filter houses—pairing dense, aromatic Iyer decoction with unskimmed milk and crisp bakery rusks to start your day.",
    steps: [
      "Brew a dense decoction using Brew and Bunch Iyer Filter Coffee Powder with minimal water (1:4 ratio).",
      "Simmer whole milk until it rises once, then reduce heat to preserve natural creaminess.",
      "Add 1 tsp raw cane sugar or jaggery directly into the warm tumbler before adding decoction.",
      "Top with steaming milk and aerate briskly with your davara set until microfoam coats the rim, then serve alongside crisp rusks or warm buns.",
    ],
    proTip:
      "Pre-warming the brass tumbler with hot water keeps your kaapi piping hot even after high aeration.",
  },
  {
    id: "black-coffee-dip-bag",
    title: "3-Minute Black Coffee Dip Bag Brew",
    method: "Single-Serve Steep Bag",
    prepTime: "3 mins",
    difficulty: "Quick",
    ratio: "1 Black Coffee Dip Bag · 180ml hot or iced water",
    recommendedBlend: "Brew and Bunch Black Coffee Dip Bags",
    description:
      "Clean, bold black coffee without an espresso machine or French press—ready in three minutes at home, the office, or while travelling.",
    steps: [
      "Place 1 Brew and Bunch Black Coffee Dip Bag into your favorite mug.",
      "Pour 180ml hot water (92°C) over the sachet and dip gently 4–5 times.",
      "Let it steep for 3–4 minutes depending on your preferred strength.",
      "Remove the dip bag and enjoy pure black coffee—or pour over ice with a slice of orange for a crisp refresher.",
    ],
    proTip:
      "Steep a Black Coffee Dip Bag directly in chilled water overnight for an effortless zero-bitterness cold brew.",
  },
  {
    id: "classic-hotel-style-kaapi",
    title: "Strong Morning Classic 70:30 Kaapi",
    method: "South Indian Filter / Stovetop",
    prepTime: "12 mins",
    difficulty: "Classic",
    ratio: "25g Classic 70:30 · 110ml hot water",
    recommendedBlend: "Brew and Bunch Classic (70:30)",
    description:
      "Designed to say bye-bye to sleep! Our bold 70% Coffee + 30% Chicory blend creates an ultra-thick hotel-style decoction that shines through rich milk.",
    steps: [
      "Spoon 25g of Brew and Bunch Classic (70:30) into the filter chamber and gently level.",
      "Pour 110ml hot water slowly and steep for 10–12 minutes.",
      "Blend 40ml of rich decoction with 120ml piping hot milk and sugar to taste.",
      "Froth thoroughly between tumbler and davara and sip hot.",
    ],
    proTip:
      "Store your Classic pouch zipped tight away from moisture to preserve its bold roasted aroma.",
  },
  {
    id: "frothy-cafe-cold-coffee",
    title: "Café-Style Frothy Iced Coffee",
    method: "Instant Shake / Blender",
    prepTime: "3 mins",
    difficulty: "Quick",
    ratio: "2 tsp Freeze-Dried Instant · 180ml chilled milk",
    recommendedBlend: "Brew and Bunch Freeze-Dried Instant Coffee",
    description:
      "Thick, creamy café-style cold coffee whipped in seconds using pure freeze-dried Arabica crystals.",
    steps: [
      "Whisk or shake 2 tsp Brew and Bunch Instant Coffee, 1.5 tsp raw sugar, and 2 tbsp warm water until thick and caramel-colored.",
      "Fill a tall glass with 5–6 ice cubes and pour 180ml chilled full-cream or oat milk.",
      "Spoon the whipped coffee foam over the milk and dust lightly with dark cocoa.",
    ],
    proTip:
      "Using a handheld milk frother for 20 seconds creates a velvety crema layer without melting the ice.",
  },
  {
    id: "bangalore-cardamom-mocha",
    title: "Bangalore Monsoon Cardamom Mocha",
    method: "Stovetop / Café Mug",
    prepTime: "5 mins",
    difficulty: "Quick",
    ratio: "1.5 tsp Instant Gold · 15g dark chocolate · 180ml milk",
    recommendedBlend: "Brew and Bunch Freeze-Dried Instant Coffee",
    description:
      "A cozy Bangalore evening indulgence blending estate coffee with melted 70% dark chocolate and a pinch of green cardamom.",
    steps: [
      "Simmer 180ml milk in a small saucepan and whisk in 15g chopped dark chocolate until glossy.",
      "Dissolve 1.5 tsp Brew and Bunch Instant Coffee in 2 tbsp hot water and stir into the chocolate milk.",
      "Finish with a tiny pinch of crushed green cardamom and serve steaming hot.",
    ],
    proTip:
      "A pinch of sea salt lifts both the dark cocoa and roasted Arabica sweetness.",
  },
];

export const BLEND_RATIO_GUIDE = [
  {
    ratio: "80 : 20",
    name: "Estate Aroma Signature",
    strength: "Rich & Aromatic",
    bestFor: "AAA Grade Seeds · Authentic aromatic everyday home filter kaapi",
    slug: "brew-bunch-estate-aroma-80-20",
  },
  {
    ratio: "70 : 30",
    name: "Classic Filter Blend",
    strength: "Bold & Strong",
    bestFor: "Say bye-bye to sleep · Strong morning kick with thick milk froth",
    slug: "brew-bunch-classic-70-30",
  },
  {
    ratio: "Traditional",
    name: "Iyer Heritage Blend",
    strength: "Velvety & Balanced",
    bestFor: "Traditional South Indian davara-tumbler kaapi & snack pairings",
    slug: "brew-bunch-iyer-blend",
  },
  {
    ratio: "100% Pure",
    name: "Pure Arabica & Dip Bags",
    strength: "Clean & Crisp",
    bestFor: "Black coffee, Dip Bags, French Press & zero-chicory brews",
    slug: "brew-bunch-pure-arabica",
  },
];

export const FALLBACK_OUTLETS: StoreOutletItem[] = [
  {
    id: "out-blr-ind",
    name: "Brew and Bunch Flagship Roastery & Café",
    outletType: "Roastery Flagship",
    city: "Bengaluru",
    state: "Karnataka",
    address: "100 Feet Road, Indiranagar, Bengaluru 560038",
    phone: "+91 97396 91331",
    hours: "6:30 AM – 10:00 PM",
  },
  {
    id: "out-blr-jyn",
    name: "Brew and Bunch Same-Day Dispatch Hub",
    outletType: "Experience Cafe",
    city: "Bengaluru",
    state: "Karnataka",
    address: "4th Block, Jayanagar, Bengaluru 560011",
    phone: "+91 97396 91331",
    hours: "7:00 AM – 9:30 PM",
  },
  {
    id: "out-mys",
    name: "Brew and Bunch Heritage Filter House",
    outletType: "Experience Cafe",
    city: "Mysuru",
    state: "Karnataka",
    address: "D Devaraj Urs Road, Mysuru 570001",
    phone: "+91 97396 91331",
    hours: "7:00 AM – 9:00 PM",
  },
  {
    id: "out-ckm",
    name: "Brew and Bunch Highland Sourcing Desk",
    outletType: "Retail Stockist",
    city: "Chikkamagaluru",
    state: "Karnataka",
    address: "MG Road, Near Azad Park, Chikkamagaluru 577101",
    phone: "+91 97396 91331",
    hours: "7:30 AM – 8:30 PM",
  },
  {
    id: "out-chn",
    name: "Brew and Bunch Mylapore Filter Counter",
    outletType: "Experience Cafe",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "Luz Church Road, Mylapore, Chennai 600004",
    phone: "+91 97396 91331",
    hours: "6:30 AM – 9:30 PM",
  },
  {
    id: "out-hyd",
    name: "Brew and Bunch Jubilee Hills Partner Store",
    outletType: "Retail Stockist",
    city: "Hyderabad",
    state: "Telangana",
    address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
    phone: "+91 97396 91331",
    hours: "8:00 AM – 9:30 PM",
  },
];

export const MARKETPLACE_PARTNERS = [
  { name: "Bangalore Express", badge: "Same-Day Delivery", tag: "Across Bengaluru" },
  { name: "Amazon India", badge: "Prime Fulfilled", tag: "Pan-India Delivery" },
  { name: "Flipkart", badge: "Assured", tag: "Top Rated" },
  { name: "Blinkit", badge: "10-Min Delivery", tag: "Select Metros" },
  { name: "Zepto", badge: "Quick Commerce", tag: "Bengaluru · Chennai" },
  { name: "Swiggy Instamart", badge: "Express", tag: "South India" },
];

export const FRANCHISE_MODELS = [
  {
    name: "Brew and Bunch Kaapi Kiosk",
    area: "100 – 180 sq. ft.",
    investment: "₹4.5L – ₹6.5L",
    idealFor: "Tech parks, metro stations, malls & hospital corridors",
    highlights: [
      "Zero royalty on coffee decoction sales for first 6 months",
      "Turnkey brass filter brewing station & royal navy signage",
      "3-day barista & decoction consistency training",
      "Direct supply of Estate Aroma 80:20, Classic 70:30 & Iyer blends",
    ],
  },
  {
    name: "Brew and Bunch Express Café",
    area: "300 – 550 sq. ft.",
    investment: "₹9.5L – ₹13L",
    idealFor: "High streets, residential hubs & college neighborhoods",
    highlights: [
      "Full filter kaapi, Black Dip Bags, rusks & hot beverages menu",
      "Retail wall selling 250g/500g Brew and Bunch pouches",
      "Complete POS, packaging & digital marketing launch kit",
      "Dedicated Bangalore supply chain manager",
    ],
  },
  {
    name: "Brew and Bunch Flagship Lounge",
    area: "900 – 1,400 sq. ft.",
    investment: "₹18L – ₹25L",
    idealFor: "Premier city hubs & boutique lifestyle districts",
    highlights: [
      "Live small-batch aroma roasting & manual pour-over bar",
      "Dedicated retail wall for AAA Grade Seeds & brassware",
      "Territory exclusivity & corporate gifting hub rights",
      "Architect-designed modern brick-and-brass café blueprint",
    ],
  },
];

export const ESTATE_INFRASTRUCTURE_STATS = [
  { value: "AAA Grade", label: "Hand-Sorted Coffee Seeds" },
  { value: "Same Day", label: "Delivery in Bangalore" },
  { value: "80:20 & 70:30", label: "Signature Filter Ratios" },
  { value: "24 Hours", label: "Fresh-Roast Pan-India Dispatch" },
];

export const COFFEE_JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "jrn-1",
    slug: "aaa-grade-seeds-estate-aroma-story",
    tag: "Estate & Gifting",
    date: "Dec 20, 2026",
    author: "Brew and Bunch Roastery",
    readTime: "4 min read",
    image: estateAromaHills,
    recommendedSlug: "brew-bunch-estate-aroma-80-20",
    title: "Why AAA Grade Seeds Make Estate Aroma 80:20 Unforgettable",
    excerpt:
      "Overview: How high-elevation AAA grade seeds and slow roasting create the signature rich aroma inside every royal-blue Brew and Bunch pouch...",
    body: [
      "Great filter coffee starts long before the grinder—it starts with bean density and grading. At Brew and Bunch, our flagship Estate Aroma (80% Coffee + 20% Chicory) begins with hand-selected AAA grade seeds grown under misty highland canopies.",
      "Uniform extra-bold seeds roast evenly from core to surface, preventing scorching and preserving sweet cocoa, toasted almond, and caramel notes.",
      "Whether you brew with a classic brass filter in Bangalore or a stainless steel dripper anywhere in India, Estate Aroma delivers a golden, fragrant decoction every morning.",
    ],
  },
  {
    id: "jrn-2",
    slug: "classic-70-30-vs-iyer-vs-estate-aroma",
    tag: "Brewing Guides",
    date: "Dec 15, 2026",
    author: "Brew and Bunch Brew Lab",
    readTime: "4 min read",
    image: brewBunchClassicStudio,
    recommendedSlug: "brew-bunch-classic-70-30",
    title: "Estate Aroma 80:20 vs Classic 70:30 vs Iyer: Which Pack Suits Your Morning?",
    excerpt:
      "Overview: Compare our three signature royal-blue pouches—from bold 70:30 morning wake-up strength to smooth 80:20 aroma and traditional Iyer heritage...",
    body: [
      "Every coffee lover has a signature cup. That is why Brew and Bunch crafts three distinct filter coffee powders tailored to how you take your milk, sugar, and strength.",
      "Choose Estate Aroma (80:20) if you love bright aromatics and balanced cocoa smoothness. Choose Classic (70:30, ₹350) when you want a strong hotel-style kick that cuts boldly through rich milk and says bye-bye to sleep.",
      "Prefer a nostalgic, velvety temple-town cup paired with evening rusks? Our Iyer Blend (₹450) delivers deep roasted body and timeless South Indian warmth.",
    ],
  },
  {
    id: "jrn-3",
    slug: "black-coffee-dip-bags-anywhere-ritual",
    tag: "Recipes & Hacks",
    date: "Dec 10, 2026",
    author: "Brew and Bunch Cafe Kitchen",
    readTime: "3 min read",
    image: brewBunchDipBags,
    recommendedSlug: "brew-bunch-black-coffee-dip-bags",
    title: "Black Coffee Dip Bags: Café-Grade Fresh Brews in 3 Minutes Without Machines",
    excerpt:
      "Overview: How single-serve Black Coffee Dip Bags bring freshly ground roasted coffee to your desk, flights, and busy Bangalore mornings...",
    body: [
      "Not every workday leaves 15 minutes for a traditional brass drip filter. Our Black Coffee Dip Bags pack freshly roasted coffee into convenient steep sachets that work with nothing more than a mug and hot water.",
      "Unlike harsh instant powders, steeping real ground coffee preserves crisp aromatics and clean body with zero bitterness.",
      "During our seasonal Buy 2 Packs offer, customers even receive complimentary Black Coffee Dip Bags worth ₹50 to sample the ritual.",
    ],
  },
  {
    id: "jrn-4",
    slug: "same-day-filter-coffee-delivery-bangalore",
    tag: "Coffee History",
    date: "Dec 05, 2026",
    author: "Brew and Bunch Bangalore Desk",
    readTime: "3 min read",
    image: brewBunchCafeStore,
    recommendedSlug: "brew-bunch-iyer-blend",
    title: "From Bangalore Cafés to Your Doorstep: Same-Day Fresh Filter Coffee",
    excerpt:
      "Overview: Why fresh roast-to-cup turnaround matters and how Brew and Bunch brings real filter coffee to neighborhoods across Bengaluru the very same day...",
    body: [
      "Coffee begins losing its brightest volatile aromatics within weeks of grinding when it sits on warehouse shelves. That is why we built Brew and Bunch around rapid small-batch dispatch.",
      "For Bengaluru coffee lovers, orders placed during the day qualify for Same-Day Delivery—arriving alongside optional pairings like bakery buns, crispy rusks, and festive gift packs.",
      "Across the rest of India, airtight zip-lock pouches ship within 24 hours so every cup tastes freshly roasted.",
    ],
  },
  {
    id: "jrn-5",
    slug: "how-to-use-indian-brass-coffee-filter",
    tag: "Brewing Guides",
    date: "Nov 28, 2026",
    author: "Brew and Bunch Brew Lab",
    readTime: "4 min read",
    image: brewBunchIyerStudio,
    recommendedSlug: "brew-bunch-brass-filter-set-combo",
    title: "How to Use a Traditional Indian Brass Coffee Filter for Authentic Decoction",
    excerpt:
      "Overview: Brewing authentic decoction at home takes just 15 minutes—learn the exact powder depth, water temperature, and pressing secret...",
    body: [
      "The classic two-chamber South Indian filter looks simple, yet pressing the powder too hard or using boiling water straight off a rolling boil can choke the drip or scorch delicate oils.",
      "Add 3 heaped tablespoons of medium-fine filter grind into the upper chamber, tap gently to level, and rest the umbrella plunger lightly on top without forcing it down.",
      "Pour 120ml of 93°C hot water in slow circles, cover with the lid, and wait 12–15 minutes. Pour the dark, syrupy first-press decoction into steaming hot milk and aerate with your davara for a rich frothy crown.",
    ],
  },
  {
    id: "jrn-6",
    slug: "gifting-filter-coffee-festive-hampers",
    tag: "Estate & Gifting",
    date: "Nov 20, 2026",
    author: "Brew and Bunch Curation Team",
    readTime: "3 min read",
    image: brewBunchNatureBanner,
    recommendedSlug: "brew-bunch-trio-combo-pack",
    title: "Festive Coffee Gifting: Pairing Filter Pouches, Dip Bags & Brass Filters",
    excerpt:
      "Overview: Thoughtful Bangalore coffee hampers for housewarmings, festivals, and corporate gifting—built around royal-blue aroma pouches...",
    body: [
      "Skip forgettable sweets and gift something loved every single morning. Pairing a 500g pouch of Estate Aroma 80:20 or Classic 70:30 with a heavy-gauge brass davara set creates an heirloom ritual.",
      "Add a box of Black Coffee Dip Bags so both milk-kaapi traditionalists and black-coffee minimalists at the table can sip together.",
      "Sip the brew, taste the bunch—delivered fresh across Bengaluru and pan-India.",
    ],
  },
];

export const SEEDED_REVIEWS: Record<string, ProductReviewItem[]> = {
  "brew-bunch-estate-aroma-80-20": [
    {
      id: "rev-1",
      productSlug: "brew-bunch-estate-aroma-80-20",
      reviewerName: "Ananya Deshpande",
      reviewerCity: "Bengaluru",
      rating: 5,
      title: "Authentic estate aroma and same-day Bangalore delivery!",
      comment:
        "Ordered Estate Aroma 80:20 in the morning and received it the very same day in Indiranagar. The decoction is thick, golden, and smells heavenly.",
      verifiedPurchase: true,
      createdAt: "2026-12-10T08:30:00Z",
    },
    {
      id: "rev-2",
      productSlug: "brew-bunch-estate-aroma-80-20",
      reviewerName: "Raghavendra Kulkarni",
      reviewerCity: "Mysuru",
      rating: 5,
      title: "AAA Grade Seeds make a noticeable difference",
      comment:
        "Smooth finish with zero bitterness even on the second press. The royal blue zip pouch keeps the coffee powder fresh for weeks.",
      verifiedPurchase: true,
      createdAt: "2026-12-14T11:15:00Z",
    },
  ],
  "brew-bunch-classic-70-30": [
    {
      id: "rev-3",
      productSlug: "brew-bunch-classic-70-30",
      reviewerName: "KarthikSubramanian",
      reviewerCity: "Bengaluru",
      rating: 5,
      title: "Best ₹350 Classic 70:30 filter powder",
      comment:
        "Strong morning wake-up cup! Thick hotel-style froth with full-cream milk. Really lives up to saying bye-bye to sleep.",
      verifiedPurchase: true,
      createdAt: "2026-12-18T09:00:00Z",
    },
  ],
  "brew-bunch-iyer-blend": [
    {
      id: "rev-4",
      productSlug: "brew-bunch-iyer-blend",
      reviewerName: "Meenakshi Iyer",
      reviewerCity: "Chennai",
      rating: 5,
      title: "True traditional South Indian flavor",
      comment:
        "Brewed in our brass filter every morning—silky crema and authentic aroma that fills the whole kitchen.",
      verifiedPurchase: true,
      createdAt: "2026-12-21T07:45:00Z",
    },
  ],
  "brew-bunch-black-coffee-dip-bags": [
    {
      id: "rev-5",
      productSlug: "brew-bunch-black-coffee-dip-bags",
      reviewerName: "Sneha Nair",
      reviewerCity: "Bengaluru",
      rating: 5,
      title: "Super convenient for office black coffee",
      comment:
        "Got the Black Coffee Dip Bags free with my 2-pack order and immediately ordered a full box. Tastes like real brewed coffee in 3 minutes!",
      verifiedPurchase: true,
      createdAt: "2026-12-22T14:20:00Z",
    },
  ],
};
