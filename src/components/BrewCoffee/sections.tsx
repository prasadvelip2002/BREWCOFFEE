import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Flame,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Minus,
  Mountain,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { submitInquiryToApi, subscribeNewsletterToApi } from "@/lib/api";
import { toast } from "sonner";
import estateAromaHills from "@/assets/customer/estate-aroma-hills.jpg";
import brewBunchLogo from "@/assets/customer/brew-bunch-logo.jpg";
import brewBunchCafeStore from "@/assets/customer/brew-bunch-cafe-store.jpg";
import brewBunchNatureBanner from "@/assets/customer/brew-bunch-nature-banner.jpg";
import brewBunchClassicStudio from "@/assets/products/brew-bunch-classic-studio.jpg";
import brewBunchIyerStudio from "@/assets/products/brew-bunch-iyer-studio.jpg";
import brewBunchDipBags from "@/assets/products/brew-bunch-dip-bags.jpg";
import brewBunchTrioStudio from "@/assets/products/brew-bunch-trio-studio.jpg";
import { Reveal } from "./Reveal";
import { waLink } from "./WhatsAppFloat";

function SectionHeading({
  eyebrow,
  title,
  sub,
  light,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className={`eyebrow ${light ? "text-accent" : "text-secondary dark:text-gold"}`}>{eyebrow}</span>
      <h2
        className={`mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl ${light ? "text-cream" : "text-foreground"}`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-sm leading-relaxed ${light ? "text-cream/70" : "text-muted-foreground"}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

export function PromoBar() {
  const items = [
    "Buy 2 Packs & Get Black Coffee Dip Bags Worth ₹50 FREE!",
    "Same-Day Delivery in Bangalore · Order Now",
    "Sip the Brew, Taste the Bunch!",
    "Classic 70:30 ₹350 · Iyer Blend ₹450 · Estate Aroma 80:20",
    "AAA Grade Seeds · Unlimited Hot Beverages",
    "Order on WhatsApp: 97396 91331",
  ];
  return (
    <div className="overflow-hidden border-y border-primary/20 bg-primary py-3">
      <div className="animate-marquee flex w-max gap-12 pr-12">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="eyebrow flex items-center gap-3 text-white/95">
            <Sparkles className="size-3.5 text-gold" /> {item}
          </span>
        ))}
      </div>
    </div>
  );
}

const stats = [
  { value: "Same Day", label: "Bangalore Door Delivery" },
  { value: "AAA Grade", label: "Hand-Sorted Seeds" },
  { value: "₹350 / ₹450", label: "Classic & Iyer 500g Packs" },
  { value: "Free Gift", label: "Dip Bags on 2-Pack Orders" },
];

export function About() {
  return (
    <section id="about" className="bg-background py-16 lg:py-24 border-t border-border/60">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-sand/50 shadow-luxe bg-card">
            <img
              src={brewBunchCafeStore}
              alt="Brew and Bunch Estate Aroma Filter Coffee featured in Bangalore café"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="bg-espresso px-5 py-3 text-xs font-semibold text-cream flex items-center justify-between">
              <span>Brew and Bunch · @brew.bunch</span>
              <span className="text-gold">Sip the Brew, Taste the Bunch!</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="eyebrow text-secondary dark:text-gold">About Brew and Bunch</span>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Start your day &amp; say bye-bye to sleep!
          </h2>
          <p className="mt-2 font-display text-lg italic text-secondary/85 dark:text-gold">
            "A filter coffee brand! Sip the brew, taste the bunch — unlimited hot beverages, time to sip!"
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Born for true filter coffee lovers in Bangalore and across India, Brew and Bunch brings real, aromatic South Indian filter coffee powder straight from AAA grade highland estates to your kitchen.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            From our signature Estate Aroma (80:20) and bold Classic (70:30) to traditional Iyer Blend and convenient Black Coffee Dip Bags, every royal-blue aroma-lock pouch is crafted for thick golden decoction and zero compromise.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                  <p className="font-display text-xl sm:text-3xl font-bold text-secondary dark:text-gold break-words">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs sm:text-sm font-bold text-primary-foreground hover:opacity-90 transition-colors"
            >
              Read Full Story &amp; Explore Our Craft →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const reasons = [
  { icon: Leaf, title: "AAA Grade Seeds", text: "Hand-selected extra-bold seeds grown in misty highland shade canopies." },
  { icon: Mountain, title: "Estate Aroma & Crema", text: "80:20, 70:30, and Iyer blends crafted for thick, golden decoction." },
  { icon: Flame, title: "Rich Aroma & Bold Kick", text: "Roasted fresh in small batches to start your day and say bye-bye to sleep." },
  { icon: Heart, title: "Same-Day Bangalore", text: "Fast local Bangalore delivery plus pan-India fresh aroma-lock dispatch." },
];

export function WhyUs() {
  return (
    <section id="why" className="bg-cream dark:bg-card py-20 lg:py-28 border-y border-border">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Why Brew and Bunch"
          title="Sip the Brew. Taste the Bunch."
          sub="The four pillars behind every royal-blue Brew and Bunch filter coffee pouch."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lg">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <r.icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-foreground">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const products = [
  {
    name: "Brew and Bunch Estate Aroma",
    weight: "500 g · 80:20",
    price: 390,
    mrp: 560,
    rating: 4.9,
    reviews: 248,
    image: estateAromaHills,
    badge: "AAA Grade Seeds",
    note: "Coffee 80% + Chicory 20%. Rich highland aroma with smooth cocoa-caramel body.",
  },
  {
    name: "Brew and Bunch Classic",
    weight: "500 g · 70:30",
    price: 350,
    mrp: 499,
    rating: 4.9,
    reviews: 312,
    image: brewBunchClassicStudio,
    badge: "Bestseller · ₹350",
    note: "Coffee 70% + Chicory 30%. Bold morning filter brew to say bye-bye to sleep.",
  },
  {
    name: "Brew and Bunch Iyer Blend",
    weight: "500 g · Heritage",
    price: 450,
    mrp: 620,
    rating: 5.0,
    reviews: 186,
    image: brewBunchIyerStudio,
    badge: "Traditional Iyer · ₹450",
    note: "Rich & strong traditional South Indian filter kaapi crafted for davara froth.",
  },
];

export function Products() {
  return (
    <section id="products" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Our Signature Pouches"
          title="Rich Aroma. Real Filter Coffee."
          sub="Buy 2 packs and get Black Coffee Dip Bags worth ₹50 FREE! Same-day delivery across Bangalore."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.name + p.weight} delay={i * 110}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:shadow-luxe">
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.name} ${p.weight}`}
                    loading="lazy"
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent-foreground shadow-gold">
                    {p.badge}
                  </span>
                  <button
                    aria-label="Add to wishlist"
                    className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground transition-colors hover:text-secondary"
                  >
                    <Heart className="size-4" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-accent" />
                    ))}
                    <span className="ml-2 text-xs text-muted-foreground">
                      {p.rating} · {p.reviews} reviews
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl">{p.name}</h3>
                  <p className="eyebrow mt-1 text-secondary dark:text-gold font-semibold">{p.weight}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.note}
                  </p>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-display text-3xl text-secondary dark:text-gold">₹{p.price}</span>
                    <span className="text-sm text-muted-foreground line-through">₹{p.mrp}</span>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={waLink(
                        `Hi Brew and Bunch! I would like to order ${p.name} (${p.weight}) for ₹${p.price}.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-secondary"
                    >
                      <ShoppingBag className="size-4" /> Order Now
                    </a>
                    <a
                      href={waLink(`Tell me more about ${p.name} ${p.weight}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-secondary hover:text-secondary dark:hover:border-gold dark:hover:text-gold"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "AAA Grade Seeds", text: "Handpicked extra-bold coffee cherries grown under misty highland tree canopies." },
  { title: "Estate Sun Drying", text: "Slowly dried on clean estate yards to lock in natural sugars and aromatic oils." },
  { title: "Small-Batch Roasting", text: "Precision roasted for dark chocolate, toasted almond, and warm caramel notes." },
  { title: "Signature Blending", text: "Crafted into Estate Aroma 80:20, Classic 70:30, Iyer Blend, and 100% Pure coffee." },
  { title: "Royal Navy Aroma Pouches", text: "Sealed immediately in zip-lock pouches with one-way freshness valves." },
  { title: "Same-Day Bangalore Delivery", text: "Dispatched rapidly across Bengaluru and pan-India within 24 hours." },
];

export function Journey() {
  return (
    <section id="journey" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="The Brew and Bunch Craft"
          title="From AAA Seeds to Your Morning Cup"
          sub="Six deliberate steps honoring authentic South Indian filter coffee."
        />
        <ol className="relative mt-16 space-y-10 border-l border-accent/30 pl-8">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <li className="relative">
                <span className="absolute -left-[2.6rem] flex size-9 items-center justify-center rounded-full bg-accent font-display text-sm text-accent-foreground">
                  {i + 1}
                </span>
                <h3 className="font-display text-2xl text-cream">{s.title}</h3>
                <p className="mt-2 text-sm text-cream/70">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const benefits = [
  "AAA Grade Highland Coffee Seeds",
  "Estate Aroma 80:20 · Classic 70:30 · Iyer",
  "Single-Serve Black Coffee Dip Bags",
  "Same-Day Delivery in Bangalore",
  "Rich aroma & thick golden decoction",
  "Sip the brew, taste the bunch!",
];

export function Difference() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <img
            src={estateAromaHills}
            alt="Brew and Bunch Estate Aroma 80:20 Filter Coffee Powder"
            loading="lazy"
            width={1000}
            height={1200}
            className="h-[30rem] w-full rounded-[2rem] object-cover shadow-luxe"
          />
        </Reveal>
        <Reveal delay={120}>
          <span className="eyebrow text-secondary dark:text-gold">The Brew and Bunch Difference</span>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Real filter coffee has arrived in your area
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Whether you crave a bold 70:30 cup before your morning commute, a balanced 80:20 Estate Aroma decoction with the family, or a 3-minute Black Coffee Dip Bag at your desk, Brew and Bunch delivers unmistakable freshness in every sip.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/12 dark:bg-gold/15 text-secondary dark:text-gold">
                  <Leaf className="size-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Kavitha Shastry",
    place: "Indiranagar, Bengaluru",
    text: "Got same-day delivery in Bangalore! Estate Aroma 80:20 brews such a thick, fragrant decoction that fills the whole house.",
  },
  {
    name: "Venkatesh Murthy",
    place: "Jayanagar, Bengaluru",
    text: "Classic 70:30 at ₹350 is unbeatable for morning filter kaapi, and the free Black Coffee Dip Bags with 2 packs were a huge bonus.",
  },
  {
    name: "Siddharth Hegde",
    place: "Chennai, TN",
    text: "The Iyer Blend tastes like authentic temple-town filter coffee. Rich crema, royal blue aroma-lock pouch, and super fresh roast.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  return (
    <section id="reviews" className="bg-espresso py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="Sip the Brew · Taste the Bunch"
          title="Loved across Bangalore & South Indian homes"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <button
                onClick={() => setIndex(i)}
                className={`h-full w-full rounded-2xl border p-7 text-left transition-all duration-500 ${
                  index === i
                    ? "border-accent/60 bg-cream/8 shadow-gold"
                    : "border-accent/15 bg-cream/4 hover:border-accent/40"
                }`}
              >
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-3.5 fill-accent" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-cream/80">"{t.text}"</p>
                <p className="mt-6 font-display text-lg text-cream">{t.name}</p>
                <p className="text-xs text-cream/60">{t.place}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const gallery = [
  { src: estateAromaHills, alt: "Brew and Bunch Estate Aroma 80:20 Filter Coffee Powder with AAA Grade Seeds", span: "md:row-span-2" },
  { src: brewBunchCafeStore, alt: "Brew and Bunch Estate Aroma Filter Coffee retail counter and café", span: "" },
  { src: brewBunchDipBags, alt: "Brew and Bunch Black Coffee Dip Bags single-serve sachets", span: "" },
  { src: brewBunchTrioStudio, alt: "Brew and Bunch royal navy pouch range — Estate Aroma, Classic & Iyer", span: "md:row-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Gallery & Brand Showcase"
          title="From Café Counter to Morning Table"
          sub="Explore our royal-blue Estate Aroma 80:20, Classic 70:30, Iyer Blend, and Black Coffee Dip Bags."
        />
        <div className="mt-14 grid auto-rows-[16rem] gap-5 md:grid-cols-3">
          {gallery.map((g, i) => (
            <Reveal key={g.alt} delay={i * 90} className={g.span}>
              <div className="h-full overflow-hidden rounded-2xl border border-border">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Highlight Banner */}
        <Reveal delay={180} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-border bg-espresso text-cream shadow-luxe grid lg:grid-cols-5">
            <div className="lg:col-span-3 aspect-video bg-black overflow-hidden">
              <img
                src={brewBunchNatureBanner}
                alt="Brew and Bunch Estate Aroma & Classic Filter Coffee Pouches"
                className="size-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="lg:col-span-2 p-7 sm:p-9 flex flex-col justify-center space-y-4">
              <span className="eyebrow text-accent">Special Bangalore Offer</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                Buy 2 Packs &amp; Get Black Coffee Dip Bags Free
              </h3>
              <p className="text-sm text-cream/75 leading-relaxed">
                Pair Estate Aroma 80:20, Classic 70:30, or Iyer Filter Coffee and enjoy complimentary Black Coffee Dip Bags worth ₹50—plus Same-Day Delivery in Bangalore!
              </p>
              <div>
                <Link
                  to="/shop"
                  search={{}}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground hover:brightness-105 transition-all"
                >
                  Shop Combos &amp; Blends →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "What makes Brew and Bunch Filter Coffee special?",
    a: "Brew and Bunch crafts small-batch filter coffee powders using AAA grade seeds in signature ratios—Estate Aroma (80:20), Classic (70:30), and traditional Iyer Blend—for rich aroma and thick golden decoction.",
  },
  {
    q: "Do you offer Same-Day Delivery in Bangalore?",
    a: "Yes! Orders across Bengaluru qualify for Same-Day Delivery. Orders outside Bangalore are freshly packed and dispatched within 24 hours with 2–5 day pan-India delivery.",
  },
  {
    q: "What is the Buy 2 Packs Free Dip Bags offer?",
    a: "When you order our 2-pack combo or any 2 packs, you receive complimentary Brew and Bunch Black Coffee Dip Bags worth ₹50—perfect for quick black coffee at work or travel.",
  },
  {
    q: "How should I brew Brew and Bunch Filter Coffee?",
    a: "Use a traditional South Indian brass or stainless steel filter. Add 2–3 heaped teaspoons of Estate Aroma, Classic, or Iyer powder into the upper cup, lightly press, and pour hot water (93°C). Steep 12–15 minutes, then froth the decoction with steaming milk.",
  },
  {
    q: "How do I choose between Estate Aroma 80:20, Classic 70:30, and Iyer?",
    a: "Estate Aroma (80:20) is smooth and aromatic; Classic (70:30, ₹350) is strong and bold for a true morning wake-up cup; Iyer Blend (₹450) delivers rich traditional South Indian temple-style body.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-background pb-24 lg:pb-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-10">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display text-lg">{f.q}</span>
                {open === i ? (
                  <Minus className="size-4 shrink-0 text-secondary dark:text-gold" />
                ) : (
                  <Plus className="size-4 shrink-0 text-secondary dark:text-gold" />
                )}
              </button>
              {open === i && (
                <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSubmitting(true);
    await submitInquiryToApi({
      type: "contact",
      fullName: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    });
    setSubmitting(false);
    setSent(true);
    toast.success("Enquiry received! Our Bangalore team will call you shortly.");
  };

  return (
    <section id="contact" className="bg-cream dark:bg-card py-20 lg:py-28 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Order & Enquiries"
          title="Bring Brew and Bunch Home"
          sub="Retail pouches, Black Coffee Dip Bags, festive gift boxes, and café supply welcome."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4">
              {[
                { icon: Phone, label: "Order & Support", value: "+91 97396 91331" },
                { icon: Mail, label: "Email", value: "hello@brewandbunch.com" },
                { icon: MapPin, label: "Hub", value: "Bengaluru (Bangalore), Karnataka, India" },
                { icon: Truck, label: "Fast Delivery", value: "Same-Day in Bangalore · Pan-India in 2–5 Days" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-background p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                    <c.icon className="size-4" />
                  </span>
                  <div>
                    <p className="eyebrow text-primary">{c.label}</p>
                    <p className="mt-1 text-sm text-foreground">{c.value}</p>
                  </div>
                </div>
              ))}
              <iframe
                title="Bengaluru location map"
                src="https://www.google.com/maps?q=Bengaluru%20Karnataka&output=embed"
                loading="lazy"
                className="h-64 w-full rounded-2xl border border-accent/20"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[1.75rem] border border-border bg-background p-7 shadow-sm"
            >
              <div className="grid gap-4">
                {[
                  { label: "Your name", type: "text", name: "name" },
                  { label: "Phone number", type: "tel", name: "phone" },
                  { label: "Email", type: "email", name: "email" },
                ].map((f) => (
                  <label key={f.name} className="block">
                    <span className="eyebrow text-primary">{f.label}</span>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      maxLength={120}
                      className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </label>
                ))}
                <label className="block">
                  <span className="eyebrow text-primary">Message / Order details</span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder="e.g. I want to order 2 packs of Estate Aroma 80:20 / Classic 70:30 with same-day Bangalore delivery."
                    className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-colors disabled:opacity-60"
              >
                {submitting ? "Sending..." : sent ? "Thank you — we'll be in touch!" : "Send Order Request"}
              </button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Prefer instant order over WhatsApp?{" "}
                <a
                  href={waLink("Hello Brew and Bunch! I would like to place an order.")}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary font-semibold underline"
                >
                  Order on WhatsApp
                </a>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    await subscribeNewsletterToApi(newsletterEmail.trim());
    setSubscribed(true);
    setNewsletterEmail("");
    toast.success("Subscribed! Use code FIRSTSIP at checkout for 15% OFF.");
  };

  return (
    <footer className="border-t border-accent/20 bg-espresso pt-16 pb-8">
      {/* Newsletter Capture Strip */}
      <div className="mx-auto max-w-7xl px-5 lg:px-10 mb-14">
        <div className="rounded-3xl border border-accent/25 bg-cream/5 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="eyebrow text-accent">Sip the Brew · Taste the Bunch</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-cream">
              Unlock 15% OFF Your First Pack (<span className="text-accent font-mono">FIRSTSIP</span>)
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-cream/65">
              Join Bangalore filter coffee lovers for fresh roast drops, free dip bag promos, and seasonal offers.
            </p>
          </div>
          {subscribed ? (
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-xs sm:text-sm text-emerald-300 font-semibold">
              Subscribed! Apply coupon <span className="font-mono text-accent">FIRSTSIP</span> in your cart for 15% OFF.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full sm:w-72 rounded-full border border-accent/30 bg-espresso/80 px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-accent px-6 py-3 text-xs sm:text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105 shrink-0"
              >
                Get 15% OFF
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-5 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <img
              src={brewBunchLogo}
              alt="Brew and Bunch Brand Emblem"
              className="size-12 rounded-2xl bg-white p-1 object-contain border border-accent/60 shadow-md"
            />
            <div>
              <p className="font-display text-2xl text-cream">
                Brew and <span className="text-gold-gradient font-normal">Bunch</span>
              </p>
              <p className="eyebrow text-accent text-[0.65rem]">Sip the Brew, Taste the Bunch</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">
            A filter coffee brand to start your day &amp; say bye-bye to sleep! AAA grade coffee seeds, Same-Day Delivery in Bangalore, and unlimited hot beverages.
          </p>
          <div className="mt-4 flex flex-col gap-1 text-xs text-cream/80">
            <span>📞 +91 97396 91331</span>
            <span>✉️ hello@brewandbunch.com</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/brew.bunch/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent/40 bg-cream/5 px-4 py-2 text-xs font-medium text-cream hover:border-accent hover:text-accent"
            >
              @brew.bunch
            </a>
            <a
              href={waLink("Hi Brew and Bunch!")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent/40 bg-accent/15 px-4 py-2 text-xs font-semibold text-accent hover:bg-accent hover:text-accent-foreground"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
        <div>
          <p className="eyebrow text-accent">Shop Coffee</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/shop" search={{}} className="hover:text-accent">All Blends &amp; Packs</Link></li>
            <li><Link to="/shop" search={{ category: "signature" }} className="hover:text-accent">Filter Coffee Powder</Link></li>
            <li><Link to="/shop" search={{ category: "cold-brew" }} className="hover:text-accent">Black Coffee Dip Bags</Link></li>
            <li><Link to="/shop" search={{ category: "instant" }} className="hover:text-accent">Instant Coffee</Link></li>
            <li><Link to="/shop" search={{ category: "combos" }} className="hover:text-accent">Combos &amp; Brass Sets</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-accent">Bangalore &amp; Brews</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/recipes" className="hover:text-accent">Brewing Recipes &amp; Journal</Link></li>
            <li><Link to="/franchise" className="hover:text-accent">Café &amp; Store Locator</Link></li>
            <li><Link to="/orders" className="hover:text-accent">Track My Orders</Link></li>
            <li><Link to="/franchise" className="hover:text-accent">Franchise Opportunity</Link></li>
            <li><Link to="/wholesale" className="hover:text-accent">B2B / HORECA Supply</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-accent">Help &amp; Policies</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/policies" hash="shipping" className="hover:text-accent">Shipping Policy</Link></li>
            <li><Link to="/policies" hash="refund" className="hover:text-accent">Return &amp; Refund Policy</Link></li>
            <li><Link to="/policies" hash="privacy" className="hover:text-accent">Privacy Policy</Link></li>
            <li><Link to="/policies" hash="terms" className="hover:text-accent">Terms &amp; Conditions</Link></li>
            <li><Link to="/admin" className="hover:text-accent">Store Admin Portal</Link></li>
          </ul>
        </div>
      </div>
      <p className="mt-12 text-center text-xs text-cream/45">
        © {new Date().getFullYear()} Brew and Bunch. All rights reserved. Bengaluru, Karnataka.
      </p>
    </footer>
  );
}
