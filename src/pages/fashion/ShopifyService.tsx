/**
 * Shopify Store Build: /fashion/shopify
 *
 * Copy source: vault Knowledge/Website/Page Copy - Shopify.md (v1, 9 Nov 2026), built "with
 * defaults" (Abdul): no price number yet, WeBlanks is the only store shown, and every CONFIRM line
 * (product cap, revision rounds, support days, migration, standalone promise, handover video,
 * COD confirmation flow) is left off.
 *
 * Facts from Abdul: sold on its own and inside Kickstarter and Scale; a store goes live in 3 weeks.
 * One build with one checklist replaces the old Starter / Growth / Enterprise packages that had no
 * prices (Hormozi: one clear offer). The old page is backed up in .audit/ShopifyService.before.tsx.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import {
  BookCall,
  ClosingBand,
  Eyebrow,
  FaqSection,
  H2,
  OfferHero,
  ProblemBlock,
  QuestionsSection,
  REVEAL,
  Reveal,
  SECTION,
  type Fact,
  type Question,
} from "@/components/offer/OfferBlocks";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import shopifyPartnerBadge from "@/assets/shopify-partner.svg";
import { ArrowRight, BarChart3, Check, Eye, Minus, Radar, Timer, Users, Wallet } from "lucide-react";

const weDo = [
  "Store design and build",
  "Product upload",
  "COD, UPI and payment gateway",
  "Shipping setup",
  "WhatsApp chat on your store",
  "Meta pixel and Conversions API",
];
const youDo = ["Send logo, product photos and logins in week 1", "Approve within 48 hours"];

const facts: Fact[] = [
  { label: "Live in", value: "3 weeks" },
  { label: "Built for", value: "Phones first" },
  { label: "For", value: "Clothing and jewellery brands" },
  { label: "We are", value: "An official Shopify Partner" },
];

const questions: Question[] = [
  {
    q: "Will it be worth the money?",
    worries: [
      {
        icon: Users,
        problem: "A freelancer will do it for less.",
        fix: "We're one team that also runs ads, tracking and content, so your store is built to work with your Meta ads from day 1.",
      },
      {
        icon: Wallet,
        problem: "I'll get surprise app bills later.",
        fix: "We set up only what you need and tell you each monthly cost upfront. Apps bill to your own account.",
      },
    ],
  },
  {
    q: "Will it sell?",
    worries: [
      {
        icon: Eye,
        problem: "Visitors look but don't buy.",
        fix: "Built for phones first: fast pages, clear sizes and prices, and COD and UPI at checkout.",
      },
      {
        icon: Radar,
        problem: "Meta doesn't learn from my sales.",
        fix: "Meta pixel and Conversions API set up and tested before launch, so every sale teaches your ads who buys.",
      },
    ],
  },
  {
    q: "How long will it take?",
    worries: [
      {
        icon: Timer,
        problem: "Store builds drag on for months.",
        fix: "Your store goes live in 3 weeks once we have your logo, product photos and logins.",
      },
    ],
  },
  {
    q: "How much of my time will it take?",
    worries: [
      {
        icon: BarChart3,
        problem: "I don't know Shopify.",
        fix: "You send the basics and approve within 48 hours. We handle the rest and show you how to run your store.",
      },
    ],
  },
];

const included = [
  "Store design on a premium Shopify theme, made for your brand",
  "Built for phones first, fast on mobile data",
  "Product upload, collections, filters and size charts",
  "Payment gateway with UPI and COD",
  "Shipping setup",
  "WhatsApp chat on your store",
  "Meta pixel, Conversions API and Google Analytics 4",
  "Basic SEO: titles, descriptions and sitemap",
];

const notIncluded = [
  "Your Shopify plan, billed to you by Shopify",
  "Paid apps and paid themes, billed to your own account",
  "Payment gateway and shipping charges",
  "Product photos: WePix AI Studio makes them, from ₹10,000 for 100 images",
];

const compare = [
  { row: "For", store: "Brands that already run their own ads", ks: "Brands that need the store and the ads" },
  { row: "What", store: "The store build on this page", ks: "Store, Andromeda V2 content plan, ad video editing and Meta ads for 3 months" },
  { row: "Price", store: "Quoted on the call", ks: "From ₹3.5L + GST" },
];

const faqs = [
  { q: "Who owns the store?", a: "You do. It's set up in your name, on your own Shopify account." },
  { q: "Do I pay Shopify separately?", a: "Yes. Your Shopify plan and any paid apps bill to your own account. We tell you each cost upfront." },
  { q: "How long does it take?", a: "3 weeks once we have your logo, product photos and logins." },
  { q: "How much does it cost?", a: "It depends on your products and what your store needs. You get the exact price in writing after the call." },
  { q: "Do you also run ads?", a: "Yes, in Kickstarter and Scale. Both include the store." },
  { q: "Can you make product photos?", a: "Yes, with WePix AI Studio: model photos, close-ups and detail shots from ₹10,000 for 100 images." },
  { q: "What if I need custom features?", a: "Tell us on the call and we'll quote them separately." },
  { q: "What happens on the call?", a: "30 minutes. We look at your products and your current store, if you have one, and tell you honestly what you need." },
];

export default function ShopifyService() {
  const lite = useLiteMotion();

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="Shopify Store Build · Official Shopify Partner"
        headline="A Shopify store built for the phone."
        accent="Live in 3 weeks."
        dream="A store that looks like the brand you're building, and makes buying easy on a phone."
        lead="For clothing and jewellery brands. We design and build your Shopify store, set up COD, UPI, shipping and WhatsApp, and connect Meta tracking so your ads learn from every sale. You send your logo, products and logins. We do the rest."
        secondary={{ href: "#included", label: "See what's included" }}
        underButtons="30 minutes. We look at your products and your current store, if you have one, and tell you honestly what you need."
        weDo={weDo}
        youDo={youDo}
        facts={facts}
      />

      <ProblemBlock
        lite={lite}
        story="Your Instagram looks premium. Your store doesn't."
        reframe="The product isn't the problem. The store is."
        causes={["Slow pages on mobile.", "A confusing checkout with no COD.", "Meta never learns who buys."]}
      />

      {/* Proof: a store we built and run ourselves */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>Stores we've built</Eyebrow>
            <h2 className={H2}>We build stores like we run our own. Because we do.</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              WeBlanks is our own blank-apparel brand from Tirupur, on a store we built. Its product images come from WePix AI Studio.
              Open it on your phone and try it yourself.
            </p>
            <ul className="mt-6 space-y-3">
              {["Built for phones, with a bottom menu that's easy to reach", "Collections, filters and clear prices", "Product images from WePix AI Studio"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://weblanks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted"
            >
              Open weblanks.com <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-[32px] border-[6px] border-foreground/90 bg-black shadow-xl">
              <img
                src="/shopify/weblanks-phone.webp"
                alt="The WeBlanks store on a phone: polo t-shirts banner, menu and cart"
                width={480}
                height={1039}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <QuestionsSection lite={lite} questions={questions} />

      {/* One build, one checklist */}
      <section id="included" className={cn(SECTION, "scroll-mt-28 border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>What's included</Eyebrow>
            <h2 className={H2}>Everything your store needs to sell.</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-12">
            <Reveal lite={lite} {...REVEAL} className="lg:col-span-7">
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
                <ul className="flex-1 space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                      <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-border pt-6 sm:flex sm:items-end sm:justify-between sm:gap-6">
                  <div>
                    <p className="font-display text-2xl font-semibold tracking-tight">Live in 3 weeks</p>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                      Your exact price depends on your products and comes in writing after the call. Custom features are quoted separately.
                    </p>
                  </div>
                  <BookCall className="mt-6 w-full shrink-0 sm:mt-0 sm:w-auto" />
                </div>
              </div>
            </Reveal>
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8 lg:col-span-5">
              <h3 className="font-display text-lg font-semibold">Not included, said plainly</h3>
              <ul className="mt-5 space-y-4">
                {notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                    <Minus className="mt-1 shrink-0 text-muted-foreground" size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Two ways to buy (money model: the store, or the store plus ads) */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Two ways to buy</Eyebrow>
            <h2 className={H2}>Just the store, or the store and the ads.</h2>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-border text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground md:text-sm">
              <div className="p-3 md:p-5" />
              <div className="p-3 md:p-5">Store only</div>
              <div className="bg-brand/5 p-3 text-brand-text md:p-5">Kickstarter</div>
            </div>
            {compare.map((c, i) => (
              <div
                key={c.row}
                className={cn(
                  "grid grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,1fr)] text-sm leading-snug md:text-[0.9375rem]",
                  i < compare.length - 1 && "border-b border-border",
                )}
              >
                <div className="p-3 font-medium md:p-5">{c.row}</div>
                <div className="p-3 text-muted-foreground md:p-5">{c.store}</div>
                <div className="bg-brand/5 p-3 font-medium md:p-5">{c.ks}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <BookCall className="w-full sm:w-auto" />
            <Link
              to="/fashion/kickstarter"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted"
            >
              See Kickstarter <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Studio: the next problem after the store (product photos) */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <Eyebrow>WePix AI Studio</Eyebrow>
            <h2 className={H2}>No product photos yet? We make them too.</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Most agencies leave you struggling for product photos after building your store. WePix AI Studio turns your raw product
              photos into ultra-realistic model images, close-ups and detail shots. No studio, no model, no photographer.
            </p>
            <p className="mt-4 text-[0.9375rem] font-semibold">From ₹10,000 for 20 products x 5 images.</p>
            <Link
              to="/ai-studio"
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted"
            >
              See AI Studio <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <figure>
              <img
                src="/ai-studio/images/before-saree-480.webp"
                alt="Before: a plain phone photo of a green saree laid flat"
                width={480}
                height={628}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] h-auto w-full rounded-2xl border border-border object-cover"
              />
              <figcaption className="mt-2 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Before:</span> phone photo
              </figcaption>
            </figure>
            <figure>
              <img
                src="/ai-studio/images/after-saree-480.webp"
                alt="After: the same green saree on an AI model, outdoors"
                width={480}
                height={861}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] h-auto w-full rounded-2xl border border-brand/40 object-cover object-[50%_35%]"
              />
              <figcaption className="mt-2 text-sm text-muted-foreground">
                <span className="font-semibold text-brand-text">After:</span> AI Studio
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Official Shopify Partner */}
      <section className="border-t border-border py-14 md:py-20">
        <div className="container max-w-3xl text-center">
          <img src={shopifyPartnerBadge} alt="Shopify Partner" width={160} height={32} loading="lazy" decoding="async" className="mx-auto mb-4 h-8 w-auto dark:invert" />
          <h2 className="font-display text-xl font-semibold md:text-2xl">Official Shopify Partner</h2>
          <p className="mx-auto mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-muted-foreground">
            As a Shopify Partner, we get Shopify's partner tools and support for every store we build.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      <ClosingBand
        title="Your brand deserves a store that sells."
        accent="Let's build it in 3 weeks."
        text="Book a 30-minute call with us. We'll look at your products and tell you exactly what your store needs."
      />
    </Layout>
  );
}
