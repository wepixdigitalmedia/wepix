/**
 * Our Works: /my-works. Rebuilt 9 Nov 2026 (old page in .audit/MyWorks.before.tsx).
 * Plan: vault Knowledge/Website/Page Copy - Works and About.md. All 28 store names stay (Abdul).
 * The old "full case study with metrics" line is gone: the detail pages have no metrics.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { BookCall, Eyebrow, SECTION } from "@/components/offer/OfferBlocks";
import { COMPANY_STATS } from "@/content/offers";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type WorkItem = {
  name: string;
  platform: "Shopify" | "WordPress";
  category: string;
  year: string;
  description: string;
  image: string;
};

type WorkFilter = "All" | "Ethnic wear" | "Fashion" | "Kidswear" | "Other";

const groupOf = (category: string): Exclude<WorkFilter, "All"> => {
  const c = category.split(" · ")[0];
  return c === "Ethnic wear" || c === "Fashion" || c === "Kidswear" ? c : "Other";
};

export const toWorkSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/['.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const works: WorkItem[] = [
  {
    name: "Alankar Chennai",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Festive and occasion wear on Shopify: anarkalis, lehengas and drape dresses with a polished, high-trust shopping flow.",
    image: "/my-works/01.webp",
  },
  {
    name: "Eitara",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Craft-led Indian wear with editorial storytelling: kurti sets, dresses and co-ords built for discovery and repeat purchases.",
    image: "/my-works/02.webp",
  },
  {
    name: "Velaura by Sri Shanmuga Silks",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Silks and sarees online with collection-led browsing, clear pricing tiers, and a heritage brand narrative.",
    image: "/my-works/03.webp",
  },
  {
    name: "Pearloze",
    platform: "Shopify",
    category: "Fashion · D2C",
    year: "2025",
    description:
      "Contemporary dresses, tops and skirts: a fashion-forward Shopify build with strong merchandising and social proof.",
    image: "/my-works/04.webp",
  },
  {
    name: "Lifashion",
    platform: "Shopify",
    category: "Kidswear · D2C",
    year: "2025",
    description:
      "Kids' apparel and unisex essentials: catalogue-heavy Shopify with age-based navigation and parent-friendly UX.",
    image: "/my-works/05.webp",
  },
  {
    name: "Reviash",
    platform: "Shopify",
    category: "Fashion · D2C",
    year: "2025",
    description:
      "Affordable luxury womenswear: dresses, co-ords and scarves with a calm, editorial storefront.",
    image: "/my-works/06.webp",
  },
  {
    name: "Yazhli Collection",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Western and ethnic occasion wear: gowns, lehengas and kurta sets with minimal, breathable visual design.",
    image: "/my-works/07.webp",
  },
  {
    name: "Label Jas",
    platform: "Shopify",
    category: "Fashion · D2C",
    year: "2026",
    description:
      "Emerging fashion label on Shopify: campaign-ready homepage, crisp collections, and conversion-focused PDPs.",
    image: "/my-works/08.webp",
  },
  {
    name: "Ishika Trends",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Full-range ethnic and fusion wear: kurti sets, gowns, sarees and maternity with strong category IA.",
    image: "/my-works/09.webp",
  },
  {
    name: "Uzvi",
    platform: "Shopify",
    category: "Beauty · D2C",
    year: "2025",
    description:
      "Skincare and beauty retail: product education, clean typography, and a trust-led path to purchase.",
    image: "/my-works/10.webp",
  },
  {
    name: "Le'Moon Baby",
    platform: "Shopify",
    category: "Kidswear · D2C",
    year: "2025",
    description:
      "Premium baby and toddler wear: rompers, dresses and accessories with a soft, giftable brand experience.",
    image: "/my-works/11.webp",
  },
  {
    name: "Suva Attire",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Tamil-forward ethnic and fusion: kurti sets, maxis and brocade drops with video-led merchandising.",
    image: "/my-works/12.webp",
  },
  {
    name: "Mini Tantini",
    platform: "Shopify",
    category: "Kidswear · D2C",
    year: "2026",
    description:
      "Playful kidswear on pure-cotton positioning: collections, trust badges, and parent-first product detail.",
    image: "/my-works/13.webp",
  },
  {
    name: "Seams to Love",
    platform: "Shopify",
    category: "Fashion · D2C",
    year: "2025",
    description:
      "Contemporary dresses and budget tiers: tiered collections, promos, and a warm boutique tone.",
    image: "/my-works/14.webp",
  },
  {
    name: "Cloudy Fit by Asmitha",
    platform: "Shopify",
    category: "Loungewear · D2C",
    year: "2025",
    description:
      "Maternity-friendly loungewear and nightwear: inclusive sizing, feeding-friendly highlights, and calm UX.",
    image: "/my-works/15.webp",
  },
  {
    name: "Oggha",
    platform: "Shopify",
    category: "Fashion · D2C",
    year: "2025",
    description:
      "Contemporary women's apparel: dresses, sets and tailored coordinates with a bold, modern storefront.",
    image: "/my-works/16.webp",
  },
  {
    name: "Hrudhay",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Occasion and everyday ethnic: gowns, anarkalis and kurtis with editorial lookbooks and fast mobile browse.",
    image: "/my-works/17.webp",
  },
  {
    name: "Angelic Weaves",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Kurtis, dresses and co-ords: polished Shopify UX with budget and clearance paths for steady conversion.",
    image: "/my-works/18.webp",
  },
  {
    name: "Madhavas The Design Studio",
    platform: "WordPress",
    category: "Interior design · Studio",
    year: "2025",
    description:
      "Commercial and residential interior design: portfolio, process, and lead generation on a bespoke WordPress build.",
    image: "/my-works/19.webp",
  },
  {
    name: "Plumeria by Jeyashilpa",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/20.webp",
  },
  {
    name: "Velzaara",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/21.webp",
  },
  {
    name: "The Alp Stores",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/22.webp",
  },
  {
    name: "Momify",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/23.webp",
  },
  {
    name: "Malliclothing",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/24.webp",
  },
  {
    name: "Sampradaya",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/25.webp",
  },
  {
    name: "Studio Mirela",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/27.webp",
  },
  {
    name: "Thugiil",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/28.webp",
  },
  {
    name: "Pink Stories",
    platform: "Shopify",
    category: "Ethnic wear · D2C",
    year: "2025",
    description:
      "Boutique ethnic wear: floral, occasion-led branding and a refined product narrative on Shopify.",
    image: "/my-works/29.webp",
  },
];

export default function MyWorks() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("All");
  const filterOptions: WorkFilter[] = ["All", "Ethnic wear", "Fashion", "Kidswear", "Other"];
  const filteredWorks = activeFilter === "All" ? works : works.filter((w) => groupOf(w.category) === activeFilter);
  const count = (f: WorkFilter) => (f === "All" ? works.length : works.filter((w) => groupOf(w.category) === f).length);

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Our work</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
              {COMPANY_STATS.storesBuilt} online stores <span className="text-brand-text">we've built.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Mostly Shopify stores for ethnic wear, kidswear and fashion labels, built for shoppers on their phones. Here are {works.length} of them.
            </p>
            <div className="mt-8">
              <BookCall className="w-full sm:w-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className={cn(SECTION, "border-t border-border pt-10 md:pt-14")}>
        <div className="container">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {filterOptions.map((f) => {
              const active = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors",
                    active ? "border-foreground bg-foreground text-background" : "border-border hover:bg-muted",
                  )}
                >
                  {f}
                  <span className={cn("text-sm", active ? "text-background/70" : "text-muted-foreground")}>{count(f)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {filteredWorks.map((work) => (
              <Link
                key={work.name}
                to={`/work/${toWorkSlug(work.name)}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-border bg-muted/40">
                  <img src={work.image} alt={`${work.name} store home page`} width={800} height={500} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {work.category.split(" · ")[0]} · {work.platform} · {work.year}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug">{work.name}</h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{work.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                    See the build <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-12 md:py-16">
        <div className="container grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {[
            { eyebrow: "Results", title: "Want the numbers behind the stores?", text: "Monthly sales before and after, from brands we grow with ads and content.", to: "/fashion/case-studies", cta: "See case studies" },
            { eyebrow: "Creatives", title: "Want to see the ads and AI shoots?", text: "AI model photos and ad videos made by our AI Studio team.", to: "/ai-studio", cta: "See AI Studio" },
          ].map((b) => (
            <div key={b.to} className="flex flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
              <Eyebrow>{b.eyebrow}</Eyebrow>
              <h2 className="font-display text-xl font-semibold leading-snug">{b.title}</h2>
              <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{b.text}</p>
              <Link to={b.to} className="mt-6 inline-flex h-12 items-center justify-center gap-2 self-start rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90">
                {b.cta} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
