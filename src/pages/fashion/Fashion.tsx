/**
 * Fashion overview: /fashion
 *
 * Redesigned 9 Nov 2026 to tie together every refreshed Fashion page, on the shared offer blocks.
 * Hormozi money model as a ladder: Masterclass (₹299, trending) → Kickstarter → Scale → Mastermind,
 * with AI Studio and Shopify as side doors. Proof is the confirmed results band (the old proof row
 * used numbers still marked unverified in content/numbers.md, so it is gone). The MCS framework
 * section is replaced by the Andromeda era block. Old page backed up in .audit/Fashion.before.tsx.
 */
import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { AndromedaEra } from "@/components/shared/AndromedaEra";
import {
  BONUSES,
  ClosingBand,
  Eyebrow,
  FaqSection,
  H2,
  OfferHero,
  ProblemBlock,
  REVEAL,
  ResultsBand,
  Reveal,
  SECTION,
  type Fact,
} from "@/components/offer/OfferBlocks";
import type { BonusKey } from "@/content/offers";
import { useIsDark } from "@/hooks/useIsDark";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { ArrowRight, Flame } from "lucide-react";

const CircularGallery = lazy(() => import("@/components/reactbits/CircularGallery/CircularGallery"));

const facts: Fact[] = [
  { label: "For", value: "Clothing and jewellery brands" },
  { label: "Start with", value: "A ₹299 masterclass" },
  { label: "Programmes", value: "From ₹3.5L + GST" },
  { label: "Team", value: "One team in Tirupur" },
];

/** The ladder: where each brand owner should start. Prices from the programme pages. */
const paths = [
  { stage: "Learning", name: "Masterclass", to: "/fashion/masterclass", text: "How to build a fashion brand from scratch. 3 hours, in Tamil, with Abdul.", price: "₹299", trending: true },
  { stage: "Doing it yourself", name: "Kickstart Course", to: "/fashion/kickstart-course", text: "64 self-paced lessons, worksheets and the Skool community. Start your brand on your own.", price: "₹79,999 · self-paced" },
  { stage: "Launching", name: "Kickstarter", to: "/fashion/kickstarter", text: "Store, content plan, ad videos and Meta ads. Live in 3 weeks, ads in month 2.", price: "From ₹3.5L + GST · 3 months" },
  { stage: "Selling ₹20L+ a month", name: "Scale Program", to: "/fashion/scale", text: "Andromeda creative testing, scaled Meta ads and funnels, with weekly numbers.", price: "From ₹5L + GST · 6 months" },
  { stage: "Want Abdul directly", name: "Mastermind", to: "/fashion/scale#plans", text: "Everything in Scale, plus 3 days in person with Abdul every month. 2 brands a month.", price: "₹15L · 6 months" },
  { stage: "Need visuals", name: "AI Studio", to: "/ai-studio", text: "Model photos and ad videos without a shoot.", price: "Photos from ₹10,000 · videos from ₹50,000" },
  { stage: "Need a store", name: "Shopify store", to: "/fashion/shopify", text: "A Shopify store built for the phone, with COD, UPI and Meta tracking.", price: "Live in 3 weeks" },
];

const portfolio = [
  { image: "/velaura-work-1.webp", text: "Velaura", description: "Saree collection launch creatives", alt: "Velaura saree collection" },
  { image: "/velaura-work-2.webp", text: "Velaura", description: "Festive drop, second campaign", alt: "Velaura saree collection, second campaign" },
  { image: "/pearloze-work-3.webp", text: "Pearloze", description: "Fashion brand store layout", alt: "Pearloze fashion brand layout" },
  { image: "/travel-drops-work-6.webp", text: "Travel Drops", description: "Travel-wear collection", alt: "Travel Drops collection" },
  { image: "/yazhli-work-5.webp", text: "Yazhili Collections", description: "Festive collection creatives", alt: "Yazhili Collections festive collection" },
  { image: "/ankarkali-work-6.webp", text: "Anarkali edit", description: "Anarkali and sharara collection", alt: "Anarkali and sharara collection" },
];

const TOOL_KEYS: BonusKey[] = ["adAngleEngine", "morningDashboard", "andromedaPlaybook"];

const faqs = [
  { q: "Who do you work with?", a: "Clothing and jewellery brands: new brands launching online, offline brands going online, and brands already selling ₹20L or more a month." },
  { q: "Where do I start?", a: "If you're still learning, start with the ₹299 masterclass. If you're ready to build or grow, book a call and we'll tell you which plan fits." },
  { q: "Do you shoot our content?", a: "No. We plan it for Meta's Andromeda V2 with our ads framework tool, you shoot it, and we edit the ad videos. WePix AI Studio can make model photos and videos without a shoot." },
  { q: "Do you manage our Instagram page?", a: "No. Your team runs your social media. We focus on what sells: the store, the content plan, the ad videos and the Meta ads." },
  { q: "Do you guarantee sales?", a: "No, and no honest agency can. We promise the work, on the dates we agree, with numbers you can see every morning." },
  { q: "Where are you based?", a: "Tirupur, Tamil Nadu. We work with brands across India." },
];

export default function Fashion() {
  const isDark = useIsDark();
  const lite = useLiteMotion();
  const ink = isDark ? "hsl(30 15% 93%)" : "hsl(20 15% 12%)";

  const heroVisual = (
    <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-3xl border border-border bg-muted">
      <img
        src={isDark ? "/fashion-hero-dark.webp" : "/fashion-hero-light.webp"}
        alt="Fashion brand campaign visuals made by WePix"
        width={635}
        height={635}
        fetchPriority="high"
        decoding="async"
        className="aspect-square h-auto w-full object-cover"
      />
    </div>
  );

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="WePix Fashion · Andromeda-era growth"
        headline="You nailed the product."
        accent="Now let's nail the marketing."
        dream="One team in Tirupur that builds your store, plans and edits your ads, and runs your Meta ads."
        lead="For clothing and jewellery brands, from the first launch to ₹1Cr a month. Learn the system in a ₹299 masterclass, or let us build it with you."
        secondary={{ href: "#paths", label: "Find your plan" }}
        underButtons="30 minutes. We look at your brand and tell you honestly which plan fits, or if none does."
        facts={facts}
        aside={heroVisual}
      />

      {/* Trending: the masterclass, the low-ticket first step */}
      <section className="border-t border-border bg-[#110F0E] text-[#FBFAF9]">
        <div className="container flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between md:py-7">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-brand-foreground">
              <Flame size={12} aria-hidden="true" /> Trending
            </span>
            <p className="text-[0.9375rem] leading-relaxed md:text-base">
              <span className="font-semibold">Fashion Brand Masterclass with Abdul.</span>{" "}
              <span className="text-[#FBFAF9]/75">How to build a fashion brand from scratch. 3 hours, in Tamil, ₹299.</span>
            </p>
          </div>
          <Link
            to="/fashion/masterclass"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-medium transition-colors hover:bg-white/10"
          >
            See the masterclass <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ProblemBlock
        lite={lite}
        story="You have good products. Sales still come one DM at a time, the ads die in a week, and every month feels like starting over."
        reframe="The product isn't the problem. The system around it is."
        causes={["A store that doesn't convert.", "Ads that die in a week.", "Nobody watching the numbers."]}
      />

      <AndromedaEra
        closingLine={
          <>
            That's why every WePix plan starts with a <span className="font-semibold">content plan</span>, not an audience list.
          </>
        }
      />

      <ResultsBand lite={lite} />

      {/* The ladder: where to start */}
      <section id="paths" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Find your plan</Eyebrow>
            <h2 className={H2}>Start where your brand is today.</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {paths.map((p, i) => (
              <Link
                key={p.name}
                to={p.to}
                className={cn(
                  "group relative flex h-full flex-col rounded-2xl border bg-card p-6 transition-colors hover:border-foreground/30",
                  p.trending ? "border-brand/50" : "border-border",
                  // Last card fills the row when it would sit alone (7 plans: 2 per row on tablets, 3 on laptops).
                  i === paths.length - 1 && paths.length % 2 === 1 && "sm:col-span-2",
                  i === paths.length - 1 && paths.length % 3 === 1 ? "lg:col-span-3" : i === paths.length - 1 && "lg:col-span-1",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{p.stage}</p>
                  {p.trending && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground">
                      <Flame size={11} aria-hidden="true" /> Trending
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.text}</p>
                <p className="mt-4 text-[0.9375rem] font-semibold">{p.price}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-text">
                  See {p.name} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Work gallery (real campaigns) */}
      <section className={cn("overflow-hidden border-t border-border bg-muted/40 py-16 md:py-24")}>
        <div className="container flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Recent work</Eyebrow>
            <h2 className={H2}>Creatives that made the scroll stop.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {lite ? "Swipe through." : "Drag or tap a card."} Each one is a real campaign for a real fashion brand.
            </p>
          </div>
          <Link
            to="/fashion/case-studies"
            className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-brand-text underline-offset-4 hover:underline"
          >
            See all case studies <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        {lite ? (
          <ul
            className="mt-8 flex gap-3 overflow-x-auto snap-x snap-mandatory overscroll-x-contain scrollbar-hide px-4 pb-2 [scroll-padding-inline:1rem]"
            aria-label="Recent campaign creatives"
          >
            {portfolio.map((p) => (
              <li key={p.image} className="w-[72%] max-w-[300px] shrink-0 snap-start">
                <figure>
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={790}
                    className="aspect-[0.76] w-full rounded-2xl bg-muted object-cover"
                  />
                  <figcaption className="mt-3">
                    <span className="block font-display font-semibold">{p.text}</span>
                    <span className="block text-sm text-muted-foreground">{p.description}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 h-[380px] sm:h-[460px] md:h-[560px]">
            <Suspense fallback={null}>
              <CircularGallery
                items={portfolio}
                bend={2.2}
                textColor={ink}
                borderRadius={0.05}
                font="600 24px 'Outfit Variable', system-ui, sans-serif"
                itemAspect={0.76}
                gap={0.22}
                fadeEdges={0.14}
                shadow={0.2}
                scrollSpeed={1.6}
                autoScroll={0.15}
              />
            </Suspense>
          </div>
        )}
      </section>

      {/* Tools we built (likelihood driver: our own systems) */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Built in-house</Eyebrow>
            <h2 className={H2}>Three tools we built for our own brands.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Every Kickstarter and Scale brand gets them, free.</p>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {TOOL_KEYS.map((k) => {
              const t = BONUSES[k];
              return (
                <div key={k} className="h-full rounded-2xl border border-border bg-card p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                    <t.icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{t.name}</h3>
                  <p className="mt-1 text-[0.9375rem] font-medium leading-snug">{t.benefit}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{t.text}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      <ClosingBand
        title="Your products are ready."
        accent="Let's get them selling."
        text="Book a 30-minute call with us, or start with the ₹299 masterclass. Either way, you'll know your next step."
      />
    </Layout>
  );
}
