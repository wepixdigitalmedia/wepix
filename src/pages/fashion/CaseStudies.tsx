/**
 * Case studies: /fashion/case-studies
 *
 * Rewritten 9 Nov 2026. Keeps the 9 brands and their Shopify dashboard screenshots that were already
 * live, and adds Fitobee. Names and the overlapping numbers now match src/content/offers.ts
 * (DESIGN.md 10.3.3, the same number everywhere): Yazhili Collections ₹43L+ a month, Le'moon Baby
 * ₹1L to ₹15L a month, Pearloze ₹2,000 to ₹10L a month, Fitobee WhatsApp to ₹10L a month online.
 * Old "31x ROAS" and "20x Growth" lines are replaced by those numbers. Old page in .audit/CaseStudies.before.tsx.
 *
 * Note for Abdul: the Yazhili card uses taasza-analytics.webp (file name from the old site). Check it
 * is Yazhili's dashboard. Dashboards show sales unblurred, as they did on the old site (DESIGN.md 11).
 */
import { Layout } from "@/components/layout/Layout";
import { ClosingBand, Eyebrow, H2, REVEAL, Reveal, SECTION } from "@/components/offer/OfferBlocks";
import { CLIENT_RESULTS } from "@/content/offers";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

type Study = { brand: string; category: string; stat: string; note: string; before?: string; text: string; image?: string };

/** Take the headline numbers from offers.ts so this page can never disagree with Kickstarter or Scale. */
function fromOffers(brand: string) {
  const r = CLIENT_RESULTS.find((c) => c.brand === brand);
  if (!r) throw new Error(`No result for ${brand} in offers.ts`);
  return { stat: r.after, note: r.note, before: r.before };
}

const studies: Study[] = [
  {
    brand: "Yazhili Collections",
    category: "Ethnic and fusion wear",
    ...fromOffers("Yazhili Collections"),
    text: "From orders through DMs to a proper D2C brand, powered by high-performing creatives and a structured ad system.",
    image: "/case-studies/taasza-analytics.webp",
  },
  {
    brand: "Le'moon Baby",
    category: "Premium kidswear",
    ...fromOffers("Le'moon Baby"),
    text: "From a basic kidswear store to a high-converting D2C brand. Adorable visuals backed by performance campaigns that drive steady sales.",
    image: "/case-studies/lemoonbaby-analytics.webp",
  },
  {
    brand: "Pearloze",
    category: "Premium western wear",
    ...fromOffers("Pearloze"),
    text: "From just another fashion page to a scroll-stopping brand. Clean visuals with campaigns built to convert.",
    image: "/case-studies/pearloze-analytics.webp",
  },
  {
    brand: "Fitobee",
    category: "D2C brand on Shopify",
    ...fromOffers("Fitobee"),
    text: "From taking orders one by one on WhatsApp to a Shopify store that sells and fulfils on its own.",
  },
  {
    brand: "Thugiil",
    category: "Kids fashion",
    stat: "₹68L+",
    note: "in sales",
    text: "Built on clean aesthetics, consistent content and a system that converts.",
    image: "/case-studies/thugiil-analytics.webp",
  },
  {
    brand: "Teebuy",
    category: "Innerwear and kidswear",
    stat: "₹60L+",
    note: "in sales",
    text: "From a local manufacturing brand to a high-volume D2C store. Value-driven products with performance campaigns that convert at scale.",
    image: "/case-studies/teebuy-analytics.webp",
  },
  {
    brand: "Cloudyfit",
    category: "Maternity and lounge wear",
    stat: "3x",
    note: "scale on the same spend",
    text: "From unstable performance to predictable scaling. Better funnels and creatives drove more output from the same budget.",
    image: "/case-studies/cloudyfit-analytics.webp",
  },
  {
    brand: "Pinkstories",
    category: "Luxury ethnic wear",
    stat: "Scroll to sold",
    note: "festive-first campaigns",
    text: "From a boutique-style brand to a fast-growing D2C store. Festive-first visuals backed by campaigns that convert.",
    image: "/case-studies/pinkstories-analytics.webp",
  },
  {
    brand: "Thedori",
    category: "Modern ethnic wear",
    stat: "From scratch",
    note: "to steady orders",
    text: "From zero traction to a steady flow of orders. Aesthetic-first content with campaigns that started converting.",
    image: "/case-studies/thedori-analytics.webp",
  },
  {
    brand: "Alankarchennai",
    category: "Designer ethnic wear",
    stat: "High-value orders",
    note: "from aesthetic collections",
    text: "Content that attracts, with campaigns that close: steady, high-value purchases from designer collections.",
    image: "/case-studies/alankarchennai-analytics.webp",
  },
];

export default function CaseStudies() {
  const lite = useLiteMotion();

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="container max-w-3xl py-12 md:py-20 lg:py-24">
          <Eyebrow>Fashion · Case studies</Eyebrow>
          <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Real brands. Real numbers.
          </h1>
          <p className="mt-5 max-w-xl font-display text-lg font-medium leading-snug md:text-xl">
            Ten fashion brands we've worked with, and what changed. No vanity metrics: sales, from the brand and its Shopify dashboard.
          </p>
        </div>
      </section>

      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>The brands</Eyebrow>
            <h2 className={H2}>What changed for each brand</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {studies.map((s) => (
              <article key={s.brand} className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                {s.image ? (
                  <div className="aspect-square overflow-hidden border-b border-border bg-muted">
                    <img
                      src={s.image}
                      alt={`${s.brand} Shopify sales dashboard`}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-square flex-col justify-end border-b border-border bg-[#110F0E] p-6 text-[#FBFAF9]">
                    <p className="font-display text-6xl font-semibold tracking-tight text-[#F04444]">{s.stat}</p>
                    <p className="mt-2 text-base text-[#FBFAF9]/80">{s.note}</p>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{s.category}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{s.brand}</h3>
                  <p className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    <span className="text-brand-text">{s.stat}</span> <span className="text-base font-medium text-muted-foreground">{s.note}</span>
                  </p>
                  {s.before && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      Before: <span className="text-foreground">{s.before}</span>
                    </p>
                  )}
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </article>
            ))}
          </Reveal>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Numbers as reported by each brand and shown in their Shopify dashboards. Past results, not a promise: every brand, product and
            ad budget is different.
          </p>
        </div>
      </section>

      <ClosingBand
        title="Want your brand to be"
        accent="the next case study?"
        text="Book a 30-minute call with us. We'll look at your brand and tell you honestly if we can help."
      />
    </Layout>
  );
}
