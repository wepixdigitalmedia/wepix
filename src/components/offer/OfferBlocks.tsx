/**
 * Shared blocks for the programme pages (Kickstarter, Scale and Mastermind, later others).
 * Same look on every offer page: DESIGN.md 9 (motion), 10 (voice), 14.1 (phones first).
 *
 * Motion rules (Abdul, 9 Nov 2026): no hover spotlight on cards, no magnet on buttons.
 * GSAP and Motion effects load only on laptops; phones and reduced motion get plain content.
 */
import { lazy, Suspense, type ReactNode } from "react";
import { BookingFormDialog } from "@/components/shared/BookingFormDialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ShinyText from "@/components/reactbits/ShinyText/ShinyText";
import GradientText from "@/components/reactbits/GradientText/GradientText";
import { useIsDark } from "@/hooks/useIsDark";
import { cn } from "@/lib/utils";
import { CLIENT_RESULTS, bonusTotal, bonusValue, rupees, type BonusKey, type IntakeStatus } from "@/content/offers";
import { ArrowDown, BookOpen, Check, Gauge, Lightbulb, Workflow, X, type LucideIcon } from "lucide-react";

const BlurText = lazy(() => import("@/components/reactbits/BlurText/BlurText"));
const AnimatedContent = lazy(() => import("@/components/reactbits/AnimatedContent/AnimatedContent"));
const ScrollReveal = lazy(() => import("@/components/reactbits/ScrollReveal/ScrollReveal"));

export const BRAND = "hsl(0 74% 49%)"; // WePix Red
export const BRAND_DEEP = "hsl(0 75% 37%)";
export const SECTION = "py-16 md:py-24 lg:py-32";
export const H2 = "font-display text-[1.75rem] leading-[1.15] md:text-4xl font-semibold tracking-tight";
/** Black band colours from DESIGN.md 4: Black, Paper, Slate (dark), Red Bright. */
export const BAND = "bg-[#110F0E] text-[#FBFAF9] border-y border-white/10";
export const REVEAL = { distance: 28, duration: 0.7, stagger: 0.08, threshold: 0.12 };

/** Scroll reveal on laptops; a plain block on phones and while the effect code loads. */
export function Reveal({
  lite,
  className,
  children,
  ...props
}: {
  lite: boolean;
  className?: string;
  children: ReactNode;
  distance?: number;
  duration?: number;
  stagger?: number;
  threshold?: number;
  delay?: number;
  trigger?: "scroll" | "mount";
}) {
  const plain = <div className={className}>{children}</div>;
  if (lite) return plain;
  return (
    <Suspense fallback={plain}>
      <AnimatedContent {...props} className={className}>
        {children}
      </AnimatedContent>
    </Suspense>
  );
}

/** Small uppercase label above a section heading (DESIGN.md 5, eyebrow). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground", className)}>{children}</p>;
}

/** The one red button on a screen (DESIGN.md 7). Opens the booking form. No motion. */
export function BookCall({ className }: { className?: string }) {
  return (
    <div className={cn("inline-block", className)}>
      <BookingFormDialog
        triggerLabel="Book a call with us"
        triggerSize="lg"
        triggerClassName="h-12 w-full rounded-xl px-6 text-[0.9375rem] font-medium bg-brand text-brand-foreground hover:bg-brand-deep shadow-none dark:shadow-none"
      />
    </div>
  );
}

/** Plain card surface, no hover effect. */
export function Card({ className, dark, children }: { className?: string; dark?: boolean; children: ReactNode }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border", dark ? "border-white/10 bg-white/[0.04]" : "border-border bg-card", className)}>
      {children}
    </div>
  );
}

/** Honest scarcity: our real monthly cap, and spots left only when the team has entered the count. */
export function IntakeNote({
  intake,
  dark,
  className,
  what = "new brands",
  reason = "so every brand gets the full team",
}: {
  intake: IntakeStatus;
  dark?: boolean;
  className?: string;
  /** e.g. "Mastermind brands" */
  what?: string;
  /** Why the cap exists, e.g. "so Abdul can give each one his time" */
  reason?: string;
}) {
  const { perMonth, monthName, nextMonthName, left } = intake;
  const text =
    left === null
      ? `We take only ${perMonth} ${what} a month, ${reason}. ${monthName} intake is open.`
      : left === 0
        ? `All ${perMonth} spots for ${monthName} are taken. Book a call now to join the ${nextMonthName} intake.`
        : `We take only ${perMonth} ${what} a month. ${left} of ${perMonth} spots left for ${monthName}.`;
  return (
    <p className={cn("flex items-start gap-2 text-sm leading-relaxed", dark ? "text-[#FBFAF9]/75" : "text-muted-foreground", className)}>
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}

// ---------------------------------------------------------------------------------------------
// Hero

export type Fact = { label: string; value: string };

export function OfferHero({
  lite,
  tag,
  headline,
  accent,
  dream,
  lead,
  secondary,
  underButtons,
  weDo = [],
  youDo = [],
  facts,
  aside,
  primary,
  forceDark,
}: {
  lite: boolean;
  tag: string;
  /** Plain part of the headline; `accent` follows inline in red. */
  headline: string;
  accent: string;
  dream: string;
  lead: string;
  secondary: { href: string; label: string };
  underButtons: ReactNode;
  weDo?: string[];
  youDo?: string[];
  facts: Fact[];
  /** Replaces the "We do / You do" card, e.g. a video on the AI Studio page. */
  aside?: ReactNode;
  /** Replaces the red "Book a call with us" button, e.g. the masterclass payment button. */
  primary?: ReactNode;
  /** The page is always dark (e.g. the pure black B2B page), whatever the site theme. */
  forceDark?: boolean;
}) {
  const isDark = useIsDark() || !!forceDark;
  const leadClass = "mt-3 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg";
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="container py-12 md:py-20 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <ShinyText
                text={tag}
                color={isDark ? "hsl(30 15% 93%)" : "hsl(20 15% 12%)"}
                shineColor={BRAND}
                speed={3}
                disabled={lite}
                className="text-sm font-medium"
              />
            </span>

            {/* One sentence that wraps naturally, red phrase inline. Gentle rise on laptops only. */}
            <Reveal lite={lite} trigger="mount" distance={18} duration={0.8}>
              <h1 className="mt-5 font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl lg:text-[3.5rem]">
                {headline}{" "}
                <GradientText colors={[BRAND, BRAND_DEEP, BRAND]} animationSpeed={6} className="!justify-start text-left align-baseline">
                  {accent}
                </GradientText>
              </h1>
            </Reveal>

            <p className="mt-5 max-w-xl font-display text-lg font-medium leading-snug md:text-xl">{dream}</p>

            {lite ? (
              <p className={leadClass}>{lead}</p>
            ) : (
              <Suspense fallback={<p className={leadClass}>{lead}</p>}>
                <BlurText text={lead} animateBy="words" direction="top" delay={22} trigger="load" className={leadClass} />
              </Suspense>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {primary ?? <BookCall className="w-full sm:w-auto" />}
              <a
                href={secondary.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted"
              >
                {secondary.label} <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">{underButtons}</div>
          </div>

          {/* Who does what: the effort side of the value equation (or a page-specific visual) */}
          <Reveal lite={lite} trigger="mount" distance={24} duration={0.8} delay={0.25} className="lg:col-span-5">
            {aside ?? (
            <Card>
              <div className="p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">We do</p>
                <ul className="mt-4 space-y-3">
                  {weDo.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                        <Check size={14} strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      <span className="text-[0.9375rem] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">You do</p>
                  <ul className="mt-4 space-y-3">
                    {youDo.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border">
                          <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />
                        </span>
                        <span className="text-[0.9375rem] leading-snug text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
            )}
          </Reveal>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-border md:mt-16 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={cn(
                "py-5 pr-4",
                i % 2 === 1 && "border-l border-border pl-4 lg:pl-6",
                i >= 2 && "border-t border-border lg:border-t-0",
                i === 2 && "lg:border-l lg:pl-6",
              )}
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{f.label}</dt>
              <dd className="mt-1.5 text-[0.9375rem] font-medium leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------
// The problem: their situation, the reframe, the causes

export function ProblemBlock({ lite, story, reframe, causes, align = "center" }: { lite: boolean; story: string; reframe: string; causes: string[]; align?: "center" | "left" }) {
  const left = align === "left";
  const reframeClass = "font-display tracking-tight text-[1.75rem] leading-[1.2] md:text-[2.75rem] md:leading-[1.15] font-semibold";
  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className={cn("container max-w-4xl", left ? "text-left" : "text-center")}>
        <p className={cn("max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg", !left && "mx-auto")}>{story}</p>
        <div className="mt-6">
          {lite ? (
            <p className={reframeClass}>{reframe}</p>
          ) : (
            <Suspense fallback={<p className={reframeClass}>{reframe}</p>}>
              <ScrollReveal
                splitBy="words"
                effect="rise"
                mode="enter"
                enableBlur
                stagger={0.04}
                duration={0.8}
                textClassName={reframeClass}
                containerClassName="my-0"
              >
                {reframe}
              </ScrollReveal>
            </Suspense>
          )}
        </div>
        <ul className={cn("mt-8 flex flex-col gap-2 md:flex-row md:gap-0", left ? "items-start" : "items-center md:justify-center")}>
          {causes.map((c, i) => (
            <li
              key={c}
              className={cn(
                "text-[0.9375rem] font-medium md:text-base",
                i > 0 && "md:border-l md:border-border md:pl-5",
                i < causes.length - 1 && "md:pr-5",
              )}
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-brand align-middle" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------
// Proof: client results (Hormozi: "Your promise is not a differentiator. Your proof is.")

export function ResultsBand({ lite, firstBrands = [] }: { lite: boolean; firstBrands?: string[] }) {
  const ordered = [...CLIENT_RESULTS].sort((a, b) => {
    const ia = firstBrands.indexOf(a.brand);
    const ib = firstBrands.indexOf(b.brand);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  return (
    <section className={cn(SECTION, BAND)}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow className="text-[#958C83]">Results</Eyebrow>
          <h2 className={H2}>From DMs and WhatsApp to lakhs a month.</h2>
        </div>
        <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {ordered.map((c) => (
            <div key={c.brand} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:p-6">
              <p className="font-display text-base font-semibold leading-snug md:text-lg">{c.brand}</p>
              <p className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#F04444] md:mt-6 md:text-5xl">{c.after}</p>
              <p className="mt-1 flex-1 text-sm leading-snug text-[#FBFAF9]/80 md:text-[0.9375rem]">{c.note}</p>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#FBFAF9]/60 md:mt-6 md:pt-4 md:text-sm">
                Before: <span className="text-[#FBFAF9]">{c.before}</span>
              </p>
            </div>
          ))}
        </Reveal>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#FBFAF9]/60">
          Monthly sales as reported by each brand. Past results, not a promise: every brand, product and ad budget is different.
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------
// Who it's for, and not for

export type Audience = { icon: LucideIcon; title: string; text: string };

export function AudienceSection({ lite, heading, audiences, notFor }: { lite: boolean; heading: string; audiences: Audience[]; notFor: ReactNode[] }) {
  return (
    <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow>Who it's for</Eyebrow>
          <h2 className={H2}>{heading}</h2>
        </div>
        <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {audiences.map((a) => (
            <Card key={a.title} className="h-full">
              <div className="p-6">
                <a.icon className="text-brand-text" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{a.text}</p>
              </div>
            </Card>
          ))}
        </Reveal>

        <div className="mt-6 rounded-2xl border border-dashed border-border p-6 md:p-8">
          <h3 className="font-display text-lg font-semibold">Not for you if</h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-x-8">
            {notFor.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                <X className="mt-1 shrink-0" size={16} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------
// The four questions (Hormozi's value equation, in the buyer's words)

export type Worry = { icon: LucideIcon; problem: string; fix: string };
export type Question = { q: string; worries: Worry[] };

export function QuestionsSection({
  lite,
  questions,
  id = "problems",
  heading = "The four questions every brand owner asks before signing",
}: {
  lite: boolean;
  questions: Question[];
  id?: string;
  heading?: string;
}) {
  return (
    <section id={id} className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow>Every worry, answered</Eyebrow>
          <h2 className={H2}>{heading}</h2>
        </div>
        <div className="mt-10 space-y-12 md:mt-14 md:space-y-16">
          {questions.map((g, gi) => (
            <div key={g.q} className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">Question {gi + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug md:text-2xl">{g.q}</h3>
              </div>
              <Reveal lite={lite} {...REVEAL} className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:col-span-8">
                {g.worries.map((w, wi) => (
                  <Card key={w.problem} className={cn("h-full", g.worries.length % 2 === 1 && wi === g.worries.length - 1 && "md:col-span-2")}>
                    <div className="flex h-full flex-col p-6">
                      <p className="font-display text-lg font-semibold leading-snug">
                        <span className="text-muted-foreground">"</span>
                        {w.problem}
                        <span className="text-muted-foreground">"</span>
                      </p>
                      <div className="mt-4 flex items-start gap-3 border-t border-border pt-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
                          <w.icon size={16} aria-hidden="true" />
                        </span>
                        <p className="text-[0.9375rem] leading-relaxed">
                          <span className="sr-only">What we do about it: </span>
                          {w.fix}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------
// Bonuses: our tools, each kills one doubt, each with a value (black band)

type BonusInfo = { icon: LucideIcon; name: string; benefit: string; text: string; doubt: string; after: string };

export const BONUSES: Record<BonusKey, BonusInfo> = {
  adAngleEngine: {
    icon: Lightbulb,
    name: "Ad Angle Engine",
    benefit: "Know what to shoot before anyone picks up a camera.",
    text: "Our in-house ads framework tool turns your product and buyer into angles, hooks, formats and counts, the way Meta's Andromeda V2 wants them. We built it because guessing what to shoot was costing our brands weeks.",
    doubt: "What if we shoot the wrong thing?",
    after: "Every shoot day starts with a list, not a debate.",
  },
  morningDashboard: {
    icon: Gauge,
    name: "Morning Numbers Dashboard",
    benefit: "Your ad results on your phone before your first coffee.",
    text: "Spend, orders, cost per purchase and ROAS for your account, every morning, with AI insights powered by Claude Opus 5.5. The same screen our team works from.",
    doubt: "How will I know if it's working?",
    after: "You stop asking for updates. You already know.",
  },
  andromedaPlaybook: {
    icon: Workflow,
    name: "Andromeda V2 Playbook",
    benefit: "Keep your ads from dying in week two.",
    text: "Our written rules for Meta's ad delivery: how many creatives, how different, when to kill, when to scale.",
    doubt: "What if the ads stop working?",
    after: "Tired ads get replaced before your numbers drop, not after.",
  },
  handoverPlaybook: {
    icon: BookOpen,
    name: "Handover Playbook",
    benefit: "Everything we learned, in your name.",
    text: "At the end, a written record of what worked: angles, audiences, creatives, numbers. Store, ad account and content are yours from day 1.",
    doubt: "Will I be stuck with an agency forever?",
    after: "You can run it yourself, or keep growing with us. Your choice.",
  },
};

export function BonusBand({ lite, keys, months, programme }: { lite: boolean; keys: BonusKey[]; months: number; programme: string }) {
  const words = ["", "One", "Two", "Three", "Four", "Five"][keys.length] ?? String(keys.length);
  return (
    <section className={cn(SECTION, BAND)}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow className="text-[#958C83]">Included free</Eyebrow>
          <h2 className={H2}>{words} tools we built for our own brands. Yours free.</h2>
          <p className="mt-4 text-base leading-relaxed text-[#FBFAF9]/75 md:text-lg">
            Worth <span className="font-semibold text-[#FBFAF9]">{rupees(bonusTotal(keys, months))}</span> over your {months} months. Included with{" "}
            {programme}.
          </p>
        </div>
        <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {keys.map((k, i) => {
            const b = BONUSES[k];
            const v = bonusValue(k, months);
            return (
              <Card key={k} dark className={cn("h-full", keys.length % 2 === 1 && i === keys.length - 1 && "md:col-span-2")}>
                <div className="flex h-full flex-col p-6 md:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <b.icon className="text-[#F04444]" size={22} aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#958C83]">Bonus {i + 1}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-xl font-semibold">{b.name}</h3>
                    <p className="text-sm font-semibold text-[#F04444]">
                      Worth {rupees(v.total)}
                      {v.basis !== "one-time" && <span className="font-normal text-[#FBFAF9]/60"> ({v.basis})</span>}
                    </p>
                  </div>
                  <p className="mt-1 text-[0.9375rem] font-medium leading-snug text-[#FBFAF9]/90">{b.benefit}</p>
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[#FBFAF9]/70">{b.text}</p>
                  <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm leading-relaxed">
                    <div>
                      <dt className="inline text-[#FBFAF9]/60">Answers the worry: </dt>
                      <dd className="inline text-[#FBFAF9]">"{b.doubt}"</dd>
                    </div>
                    <div>
                      <dt className="inline text-[#FBFAF9]/60">After: </dt>
                      <dd className="inline text-[#FBFAF9]">{b.after}</dd>
                    </div>
                  </dl>
                </div>
              </Card>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------
// FAQ and closing

export function FaqSection({ faqs, heading = "Questions brand owners ask us" }: { faqs: { q: string; a: string }[]; heading?: string }) {
  return (
    <section className={cn(SECTION, "border-t border-border")}>
      <div className="container max-w-3xl">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className={H2}>{heading}</h2>
        <Accordion type="single" collapsible className="mt-8 w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.q} value={`faq-${i}`}>
              <AccordionTrigger className="min-h-14 py-4 text-left font-display text-base font-medium hover:no-underline md:text-lg">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[0.9375rem] leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function ClosingBand({
  title,
  accent,
  text,
  children,
  cta,
}: {
  title: string;
  accent: string;
  text: string;
  children?: ReactNode;
  /** Replaces the red "Book a call with us" button. */
  cta?: ReactNode;
}) {
  return (
    <section className={cn("py-16 md:py-24", BAND)}>
      <div className="container max-w-3xl text-center">
        <h2 className={H2}>
          {title}{" "}
          <GradientText colors={["#F04444", BRAND, "#F04444"]} animationSpeed={6} className="inline-flex">
            {accent}
          </GradientText>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#FBFAF9]/75 md:text-lg">{text}</p>
        <div className="mt-8 flex justify-center">{cta ?? <BookCall className="w-full sm:w-auto" />}</div>
        {children}
      </div>
    </section>
  );
}
