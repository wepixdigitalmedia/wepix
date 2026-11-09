/**
 * Book a call: /fashion/book
 *
 * Rewritten 9 Nov 2026. CTA is "Book a call with us" (DESIGN.md 10.5): the old "Book a Free Strategy
 * Call. It's like therapy..." and "Schedule Your Call" are gone. Hormozi: say exactly what they get
 * on the call (the live angle demo, confirmed by Abdul), show proof next to the ask, and let them
 * pick the plan that fits with real prices. Old page backed up in .audit/BookACall.before.tsx.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { BookCall, Eyebrow, FaqSection, H2, ResultsBand, REVEAL, Reveal, SECTION } from "@/components/offer/OfferBlocks";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { ArrowRight, Check } from "lucide-react";

const covers = [
  "Your products, your numbers and where you want the brand to be.",
  "Which plan fits: Kickstarter, Scale, Mastermind, AI Studio or just a Shopify store. If nothing fits, we'll say so.",
  "If you're launching, we run one of your products through our Ad Angle Engine, live. You leave with ad angles whether you sign or not.",
  "A rough plan for your first 3 months, and what it costs. No hidden costs.",
  "Your questions. Ask us anything.",
];

const plans = [
  { name: "Kickstarter", to: "/fashion/kickstarter", length: "3 months", price: "From ₹3.5L + GST", for: "Launching your brand online" },
  { name: "Scale Program", to: "/fashion/scale", length: "6 months", price: "From ₹5L + GST", for: "Selling ₹20L to ₹1Cr a month" },
  { name: "Mastermind", to: "/fashion/scale#plans", length: "6 months", price: "₹15L", for: "Scale, plus Abdul working with you directly" },
  { name: "AI Studio", to: "/ai-studio", length: "Per pack", price: "Photos from ₹10,000, videos from ₹50,000", for: "Model photos and ad videos without a shoot" },
  { name: "Shopify store", to: "/fashion/shopify", length: "Live in 3 weeks", price: "Quoted on the call", for: "Just the store, built for phones" },
];

const steps = [
  { title: "Fill a short form", text: "Your name, number and brand. It takes about a minute." },
  { title: "We fix a time", text: "We reply within 24 hours on working days to set up the call." },
  { title: "30 minutes with our team", text: "We look at your brand together and tell you honestly what fits." },
];

const faqs = [
  { q: "Do I pay for the call?", a: "No. The call is 30 minutes with our team, and there's no pressure to sign." },
  {
    q: "What should I keep ready?",
    a: "A few of your products, your store link if you have one, and your Meta ads numbers if you already run ads.",
  },
  { q: "Will you push me to sign up?", a: "No. If none of our plans fits your brand right now, we'll tell you that on the call." },
  { q: "Do you work with jewellery brands?", a: "Yes. Clothing and jewellery brands are who we work with every day." },
];

export default function BookACall() {
  const lite = useLiteMotion();

  return (
    <Layout>
      {/* Hero: the ask, plainly, with the button right there */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="container max-w-3xl py-12 md:py-20 lg:py-24">
          <Eyebrow>Fashion · Book a call</Eyebrow>
          <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Book a call with us.
          </h1>
          <p className="mt-5 max-w-xl font-display text-lg font-medium leading-snug md:text-xl">
            30 minutes with our team. We look at your brand and tell you honestly what fits, even if that's nothing we sell.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookCall className="w-full sm:w-auto" />
            <a
              href="#plans"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted"
            >
              See the plans
            </a>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">We reply within 24 hours on working days to fix a time.</p>
        </div>
      </section>

      {/* What we'll cover */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>On the call</Eyebrow>
            <h2 className={H2}>What we'll cover in 30 minutes</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="lg:col-span-7">
            <ul className="space-y-4">
              {covers.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed md:text-lg">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                    <Check size={14} strokeWidth={2.75} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Proof next to the ask */}
      <ResultsBand lite={lite} />

      {/* Pick the plan that fits */}
      <section id="plans" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Our plans</Eyebrow>
            <h2 className={H2}>Not sure which plan fits? That's what the call is for.</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {plans.map((p) => (
              <Link
                key={p.name}
                to={p.to}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{p.length}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.for}</p>
                <p className="mt-4 text-[0.9375rem] font-semibold">{p.price}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-text">
                  See {p.name} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>What happens next</Eyebrow>
            <h2 className={H2}>Three steps. About a minute of your time to start.</h2>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-semibold",
                    i === 0 ? "bg-brand text-brand-foreground" : "border border-border bg-background",
                  )}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <BookCall className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />
    </Layout>
  );
}
