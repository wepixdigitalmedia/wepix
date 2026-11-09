/**
 * B2B Growth Program: /business (menu says "B2B").
 *
 * v2, 9 Nov 2026 (Abdul): redesigned around cash flow, with the cash-flow section in pure black (page stays light):
 * Tirupur factories chase 1 to 2 lakh-piece orders and wait up to 180 days to be paid, while 1,000 to
 * 5,000-piece buyers pay 50% or full upfront. First build kept in .audit/business-Business.v1-light.tsx.
 * Plan and answers: vault Knowledge/Website/Page Copy - Business.md. Facts in src/content/b2b.ts.
 * No orders, leads or reply rates promised; the 30-day promise is on our own work; no client names yet.
 */
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import {
  AudienceSection,
  BookCall,
  Card,
  ClosingBand,
  Eyebrow,
  FaqSection,
  H2,
  OfferHero,
  REVEAL,
  Reveal,
  SECTION,
  type Audience,
  type Fact,
} from "@/components/offer/OfferBlocks";
import { Timeline } from "@/components/academy/AcademyBlocks";
import { B2B, B2B_DELIVERABLES, B2B_FAQS, B2B_PHASES, B2B_ROLES, CASH_FLOW, MARKET_SHIFT } from "@/content/b2b";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { ArrowRight, BadgeCheck, Building2, Check, Factory, Globe, Linkedin, Search, ShieldCheck, Ship, Users, X } from "lucide-react";

/** Pure black for the cash-flow section only (Abdul, 9 Nov 2026: "the particular section", not the page). */
const PURE_BLACK = {
  "--background": "0 0% 0%",
  "--card": "0 0% 5%",
  "--muted": "0 0% 8%",
  "--border": "0 0% 15%",
  "--muted-foreground": "0 0% 64%",
  "--foreground": "0 0% 96%",
  "--card-foreground": "0 0% 96%",
} as CSSProperties;

const facts: Fact[] = [
  { label: "Length", value: `${B2B.months} months` },
  { label: "Price", value: B2B.priceFrom },
  { label: "Built by", value: "Abdul and the WePix tech team" },
  { label: "For", value: "Manufacturers and exporters" },
];

const buyerChecks = [
  { icon: Search, title: "Google", text: "They search your company name before they reply." },
  { icon: Globe, title: "Your website", text: "Capabilities, MOQ, lead times, and a clear way to enquire." },
  { icon: Linkedin, title: "LinkedIn", text: "Is the company active? Who runs it? Do they post?" },
  { icon: BadgeCheck, title: "Certifications", text: "Quality marks and export approvals, easy to find." },
  { icon: Factory, title: "The factory", text: "Real photos of machines, people and production." },
];

const audiences: Audience[] = [
  { icon: Factory, title: "Manufacturers", text: "You make the product in your own unit and have room for short runs." },
  { icon: Ship, title: "Exporters", text: "You sell abroad, or want to, and most orders still come from fairs, agents or old contacts." },
  { icon: Users, title: "Teams that reply fast", text: "Someone on your side can answer a buyer within a day and send samples." },
];

const notFor = [
  "You trade without your own production.",
  "You only want container-load orders.",
  "You want orders guaranteed. Nobody honest can promise that.",
];

export default function Business() {
  const lite = useLiteMotion();

  return (
    <Layout>
        <OfferHero
          lite={lite}
          tag="B2B Growth Program · for manufacturers"
          headline="Your factory doesn't need one more 2 lakh-piece order. It needs"
          accent="buyers who pay upfront."
          dream="We bring 1,000 to 5,000-piece buyers to your factory: the brands that pay 50% or more in advance."
          lead="Abdul plans it with you. Our tech team builds the website, LinkedIn, outreach and ads. Your team takes the calls."
          secondary={{ href: "#cash-flow", label: "Why small orders win" }}
          underButtons={<p>{B2B.priceFrom} for {B2B.months} months. Live in {B2B.promiseDays} days, or the next month is free. {B2B.priceNote}</p>}
          weDo={["B2B website and LinkedIn", "AI content every week", "Buyer lists and safe outreach", "CRM and follow-ups", "LinkedIn and Meta ads from month 4"]}
          youDo={["Share factory details and photos", "Reply to buyers within a day", "Handle samples and orders"]}
          facts={facts}
        />

        {/* Cash flow: the big order vs the small order */}
        <section id="cash-flow" className={cn(SECTION, "dark scroll-mt-28 bg-background text-foreground")} style={PURE_BLACK}>
          <div className="container">
            <div className="max-w-3xl">
              <Eyebrow>Why small orders win</Eyebrow>
              <h2 className={H2}>Tirupur chases lakh-piece orders. The cash is in the small ones.</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Most factories here want the 1 lakh or 2 lakh-piece order, then wait months to get paid for it. Few care about the 1,000 or 5,000-piece buyer. That buyer pays half upfront, often all of it.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{CASH_FLOW.big.label}</p>
                <p className="mt-2 font-display text-3xl font-semibold tracking-tight">{CASH_FLOW.big.size}</p>
                <ul className="mt-6 space-y-3">
                  {CASH_FLOW.big.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-muted-foreground">
                      <X className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-brand/60 bg-card p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">{CASH_FLOW.small.label}</p>
                <p className="mt-2 font-display text-3xl font-semibold tracking-tight">{CASH_FLOW.small.size}</p>
                <ul className="mt-6 space-y-3">
                  {CASH_FLOW.small.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[0.9375rem] leading-snug">
                      <Check className="mt-0.5 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <figure className="mt-12 max-w-4xl border-l-2 border-brand pl-6 md:mt-16 md:pl-8">
              <blockquote className="font-display text-[1.75rem] font-semibold leading-[1.2] tracking-tight md:text-[2.5rem]">{CASH_FLOW.saying}</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">Abdul Navas, founder, WePix</figcaption>
            </figure>
          </div>
        </section>

        {/* The market is changing */}
        <section className={cn(SECTION, "border-t border-border")}>
          <div className="container">
            <div className="max-w-3xl">
              <Eyebrow>The market is changing</Eyebrow>
              <h2 className={H2}>{MARKET_SHIFT.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{MARKET_SHIFT.body}</p>
            </div>
            <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
              {MARKET_SHIFT.asks.map((m) => (
                <Card key={m.q} className="h-full">
                  <div className="p-6">
                    <p className="font-display text-lg font-semibold leading-snug">"{m.q}"</p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{m.a}</p>
                  </div>
                </Card>
              ))}
            </Reveal>
            <p className="mt-8 max-w-3xl text-base font-medium leading-relaxed md:text-lg">{MARKET_SHIFT.close}</p>
          </div>
        </section>

        {/* What buyers check */}
        <section className={cn(SECTION, "border-t border-border")}>
          <div className="container">
            <div className="max-w-2xl">
              <Eyebrow>Why the foundation comes first</Eyebrow>
              <h2 className={H2}>What a buyer checks before they reply to you</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Send outreach before these are ready and most of it is wasted. So month 1 fixes them first.
              </p>
            </div>
            <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-5">
              {buyerChecks.map((b) => (
                <Card key={b.title} className="h-full">
                  <div className="p-6">
                    <b.icon className="text-brand-text" size={22} aria-hidden="true" />
                    <h3 className="mt-4 font-display text-lg font-semibold">{b.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{b.text}</p>
                  </div>
                </Card>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Six months */}
        <section id="six-months" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
          <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>The six months</Eyebrow>
              <h2 className={H2}>Foundation, lead engine, nurture, then ads</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Each phase builds on the one before. Buyers check you first, so the website and LinkedIn come before a single email goes out.
              </p>
            </div>
            <div className="lg:col-span-7">
              <Timeline rows={B2B_PHASES.map((p) => ({ when: `${p.when} · ${p.title}`, what: `${p.what} ${p.result}` }))} />
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className={cn(SECTION, "border-t border-border")}>
          <div className="container">
            <div className="max-w-2xl">
              <Eyebrow>What we build</Eyebrow>
              <h2 className={H2}>Nine pieces, built and running for you</h2>
            </div>
            <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {B2B_DELIVERABLES.map((d, i) => (
                <div key={d.title} className="h-full rounded-2xl border border-border bg-card p-6">
                  <span className="font-display text-sm font-semibold text-brand-text">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold">{d.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{d.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Who does what */}
        <section className={cn(SECTION, "border-t border-border")}>
          <div className="container">
            <div className="max-w-2xl">
              <Eyebrow>Who does what</Eyebrow>
              <h2 className={H2}>Coaching from Abdul, execution from our team</h2>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              {B2B_ROLES.map((r, i) => {
                const Icon = i === 0 ? Users : i === 1 ? Building2 : Factory;
                return (
                  <Card key={r.who} className="h-full">
                    <div className="p-6">
                      <Icon className="text-brand-text" size={22} aria-hidden="true" />
                      <h3 className="mt-4 font-display text-lg font-semibold">{r.who}</h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{r.does}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">{B2B.proofLine}</p>
          </div>
        </section>

        <AudienceSection lite={lite} heading="For manufacturers ready for buyers who pay upfront" audiences={audiences} notFor={notFor} />

        {/* Price and promise */}
        <section className={cn(SECTION, "border-t border-border")}>
          <div className="container grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <Eyebrow>{B2B.name}</Eyebrow>
              <p className="text-sm text-muted-foreground">Starts at</p>
              <p className="mt-1 font-display text-4xl font-semibold tracking-tight md:text-5xl">{B2B.price}*</p>
              <p className="mt-2 text-[0.9375rem] text-muted-foreground">{B2B.months} months, everything on this page included.</p>
              <ul className="mt-6 space-y-2">
                {B2B_DELIVERABLES.map((d) => (
                  <li key={d.title} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                    <span>{d.title}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">{B2B.priceNote}</p>
              <BookCall className="mt-6 w-full sm:w-auto" />
            </div>
            <div className="flex flex-col rounded-2xl border border-brand/60 bg-card p-6 md:p-8">
              <ShieldCheck className="text-brand-text" size={26} aria-hidden="true" />
              <Eyebrow className="mt-4">Our promise</Eyebrow>
              <h3 className="font-display text-2xl font-semibold leading-snug">Live in {B2B.promiseDays} days, or the next month is free.</h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">{B2B.promiseLine}</p>
              <p className="mt-auto pt-6 text-sm leading-relaxed text-muted-foreground">
                We don't promise orders. Those depend on your product, price, samples and replies. We promise the system, built and running on time.
              </p>
            </div>
          </div>
        </section>

        {/* AI teaser */}
        <section className="border-t border-border py-12 md:py-16">
          <div className="container">
            <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="max-w-2xl">
                <Eyebrow>AI Employees and agents</Eyebrow>
                <h2 className="font-display text-xl font-semibold leading-snug">Want buyer enquiries answered on WhatsApp at midnight?</h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  Our AI Employees and custom agents answer enquiries, follow up on samples and qualify leads, then hand the serious ones to your team.
                </p>
              </div>
              <Link
                to="/business/ai-agents"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90"
              >
                See AI Agents <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <FaqSection faqs={B2B_FAQS} heading="Questions manufacturers ask us" />

        <ClosingBand
          title="Fill your order book with"
          accent="buyers who pay upfront."
          text={`Starts at ${B2B.price} for ${B2B.months} months. A 30-minute call tells you the exact price for your scope, and honestly whether it fits.`}
        />
    </Layout>
  );
}
