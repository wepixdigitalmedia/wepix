/**
 * Kickstart Course: /fashion/kickstart-course (moved from /academy/kickstart-course on 9 Nov 2026, Abdul;
 * the old address redirects). The do-it-yourself path for fashion brand owners.
 *
 * Redesigned 9 Nov 2026 on the shared offer blocks (old page in .audit/academy-KickstartCourse.before.tsx).
 * Plan: vault Knowledge/Website/Page Copy - Academy.md, section 4. Abdul's answers (9 Nov 2026):
 * list price stays ₹79,999 (the lower masterclass upsell price is not shown here); the course includes
 * self-paced videos, worksheets and templates, and the Skool community. No live calls.
 *
 * Left out until confirmed: the accountability manager, live weekly Q&A, "store built live by WePix",
 * "500+ Skool members", "40+ hours", "₹2Cr+ ad spend", "50+ brands", the "Version 2.0" changelog and
 * the old bonus values. Lesson counts come from src/content/kickstartCurriculum.ts.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import {
  AudienceSection,
  ClosingBand,
  Eyebrow,
  FaqSection,
  H2,
  OfferHero,
  ProblemBlock,
  REVEAL,
  Reveal,
  SECTION,
  type Audience,
  type Fact,
} from "@/components/offer/OfferBlocks";
import { SecuredByRazorpay } from "@/components/offer/SecuredByRazorpay";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { COURSE_PRICE, ENROLL_URL } from "@/data/kickstartCourseConstants";
import { COURSE_STATS, CURRICULUM } from "@/content/kickstartCurriculum";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, FileSpreadsheet, Infinity as InfinityIcon, PlayCircle, Rocket, Store, Users, Sprout } from "lucide-react";

/** The one red button on this page: pays on Razorpay in a new tab. No motion. */
function EnrolButton({ className, label = `Enrol now · ${COURSE_PRICE}` }: { className?: string; label?: string }) {
  return (
    <a
      href={ENROLL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-xl bg-brand px-6 text-[0.9375rem] font-medium text-brand-foreground transition-colors hover:bg-brand-deep",
        className,
      )}
    >
      {label}
    </a>
  );
}

const included = [
  { icon: PlayCircle, title: `${COURSE_STATS.lessons} self-paced video lessons`, text: `${COURSE_STATS.modules} modules in ${COURSE_STATS.phases} phases, from picking a niche to running Meta ads. Watch on your phone, at your pace.` },
  { icon: FileSpreadsheet, title: `${COURSE_STATS.worksheets} worksheets and templates`, text: "Demand scorecard, landed cost calculator, content calendar, influencer scripts, KPI dashboard and more. Fill them in as you go." },
  { icon: Users, title: "The Skool community", text: "A private group of founders at the same stage. Share your work, ask questions, learn from each other." },
  { icon: InfinityIcon, title: "Lifetime access", text: "Pay once. Come back to any lesson whenever you need it." },
];

const facts: Fact[] = [
  { label: "Lessons", value: `${COURSE_STATS.lessons} in ${COURSE_STATS.modules} modules` },
  { label: "Format", value: "Self-paced video" },
  { label: "Worksheets", value: `${COURSE_STATS.worksheets} worksheets and templates` },
  { label: "Access", value: "Lifetime, one-time payment" },
];

const audiences: Audience[] = [
  { icon: Sprout, title: "First-time founders", text: "You want to start a fashion or jewellery brand and do it properly, step by step." },
  { icon: Store, title: "Boutique owners going online", text: "Your shop sells. You want a store, content and ads that sell across India." },
  { icon: Rocket, title: "Do-it-yourself people", text: "You'd rather learn it and run it yourself than hand it to an agency." },
];

const notFor = [
  "You want a shortcut. This is 64 lessons of real work.",
  "You won't fill in the worksheets. They're where the learning happens.",
  <>
    You want someone to do it for you. The{" "}
    <Link to="/fashion/kickstarter" className="font-medium text-foreground underline underline-offset-4">
      Kickstarter Program
    </Link>{" "}
    does that.
  </>,
];

const faqs = [
  { q: "Is it live or recorded?", a: "Recorded. Every lesson is a video you watch at your own pace. Questions go to the Skool community." },
  { q: "How long do I have access?", a: "For life. Pay once and come back to any lesson whenever you need it." },
  { q: "Do I need a store already?", a: "No. Module 4 takes you through setting one up, starting lean with Shopify." },
  { q: "Do I need marketing experience?", a: "No. The course starts from picking your niche and builds up to Meta ads in Phase 3." },
  {
    q: "Is this the same as the Kickstarter Program?",
    a: "No. The Kickstart Course is do it yourself: you learn and do the work. The Kickstarter Program is done with you: our team builds your store, shoots your content and runs your ads for 3 months.",
  },
  { q: "How do I get access after paying?", a: "Pay on Razorpay. Your access details come to the email you pay with. If they don't arrive, WhatsApp us on +91 93423 66970." },
  { q: "Can I get a refund?", a: "No. You get the full course the moment you pay, so all sales are final. Please go through the lessons list and these questions before you enrol." },
  { q: "Will this guarantee sales?", a: "No. It teaches the steps that have worked for the brands we run. Results depend on your product, your work and many other things." },
];

export default function KickstartCourse() {
  const lite = useLiteMotion();

  const heroCard = (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">What you get</p>
      <ul className="mt-4 space-y-3">
        {included.map((b) => (
          <li key={b.title} className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-text">
              <b.icon size={16} aria-hidden="true" />
            </span>
            <span className="text-[0.9375rem] font-medium leading-snug">{b.title}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-border pt-5">
        <p className="font-display text-4xl font-semibold tracking-tight">{COURSE_PRICE}</p>
        <p className="mt-1 text-sm text-muted-foreground">One-time payment. Lifetime access.</p>
      </div>
      <SecuredByRazorpay className="mt-5 border-t border-border pt-5" />
    </div>
  );

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="Kickstart Course · do it yourself · self-paced"
        headline="Start your fashion brand on your own, with"
        accent="the playbook we use for our clients."
        dream={`${COURSE_STATS.lessons} lessons, from picking your niche to running Meta ads, at your own pace.`}
        lead="The do-it-yourself path from WePix: Abdul's step-by-step video lessons, worksheets and templates, and a community of founders at the same stage. No agency, no monthly fee."
        secondary={{ href: "#curriculum", label: `See all ${COURSE_STATS.lessons} lessons` }}
        underButtons={
          <>
            <p>One-time payment of {COURSE_PRICE}. Lifetime access.</p>
            <SecuredByRazorpay className="mt-3" />
          </>
        }
        facts={facts}
        aside={heroCard}
        primary={<EnrolButton className="w-full sm:w-auto" />}
      />

      <ProblemBlock
        lite={lite}
        story="You want to start a fashion brand. YouTube gives you a hundred opinions and no order to do things in."
        reframe="You don't need more tips. You need the steps, in order."
        causes={["Niche before logo.", "Store before ads.", "Numbers before scaling."]}
      />

      {/* Curriculum */}
      <section id="curriculum" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>The curriculum</Eyebrow>
            <h2 className={H2}>
              {COURSE_STATS.phases} phases, {COURSE_STATS.modules} modules, {COURSE_STATS.lessons} lessons
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Each module ends with something done, not just something learned. Tap a module to see its lessons.
            </p>
          </div>
          <div className="mt-10 space-y-10 md:space-y-14">
            {CURRICULUM.map((phase, pi) => (
              <div key={phase.id} className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">Phase {pi + 1}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug md:text-2xl">{phase.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{phase.description}</p>
                </div>
                <Accordion type="single" collapsible className="lg:col-span-8">
                  {phase.modules.map((m) => (
                    <AccordionItem key={m.id} value={m.id} className="border-border">
                      <AccordionTrigger className="min-h-14 py-4 text-left hover:no-underline">
                        <span className="flex items-baseline gap-3 pr-2">
                          <span className="w-9 shrink-0 font-display text-sm font-semibold text-muted-foreground">{m.id}</span>
                          <span>
                            <span className="block font-display text-base font-semibold leading-snug md:text-lg">{m.title}</span>
                            <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{m.lessons.length} lessons</span>
                          </span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="rounded-xl bg-muted/60 p-4 text-[0.9375rem] leading-relaxed">
                          <span className="font-semibold">By the end: </span>
                          {m.outcome}
                        </p>
                        <ol className="mt-4 space-y-3">
                          {m.lessons.map((l) => (
                            <li key={l.num} className="flex gap-3 text-[0.9375rem] leading-snug">
                              <span className="w-10 shrink-0 tabular-nums text-muted-foreground">{l.num}</span>
                              <span className="flex-1">
                                {l.title}
                                {(l.worksheet || l.live) && (
                                  <span className="mt-1.5 flex flex-wrap gap-1.5">
                                    {l.live && <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">Screen demo</span>}
                                    {l.worksheet && <span className="rounded-full border border-border px-2 py-0.5 text-xs">Worksheet: {l.worksheet}</span>}
                                  </span>
                                )}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <EnrolButton className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* Fast win */}
      <section className="border-t border-border bg-[#110F0E] py-16 text-[#FBFAF9] md:py-24">
        <div className="container max-w-3xl">
          <Eyebrow className="text-[#958C83]">Your first week</Eyebrow>
          <h2 className={H2}>By the end of Module 1, your niche is picked and checked.</h2>
          <p className="mt-4 text-base leading-relaxed text-[#FBFAF9]/75 md:text-lg">
            You test demand before you spend a rupee on stock, using the Demand Validation Scorecard, then finish your Brand Brief. Every later module builds on that brief.
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>What's included</Eyebrow>
            <h2 className={H2}>Everything you need to do it yourself</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {included.map((b) => (
              <div key={b.title} className="h-full rounded-2xl border border-border bg-card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
                  <b.icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{b.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <AudienceSection lite={lite} heading="For founders who want to build it themselves" audiences={audiences} notFor={notFor} />

      {/* Mentor */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <div className="mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-full ring-1 ring-border">
              <img
                src="/mentor-abdul-480.webp"
                alt="Abdul Navas, founder of WePix Digital Media"
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full scale-[1.04] rounded-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <Eyebrow>Your teacher</Eyebrow>
            <h2 className={H2}>Abdul Navas</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Abdul is the founder of WePix Digital Media in Tirupur. His team builds stores, shoots content and runs Meta ads for clothing and jewellery brands every day. This course is that work, written down as steps you can follow on your own.
            </p>
            <ul className="mt-6 space-y-3">
              {["Works with clothing and jewellery brands every day", "Founder of WePix Digital Media, Tirupur", "Teaches from real brand work, not theory"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Price */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container max-w-xl">
          <div className="rounded-2xl border border-border bg-card p-6 text-center md:p-10">
            <Eyebrow>Kickstart Course</Eyebrow>
            <p className="font-display text-5xl font-semibold tracking-tight md:text-6xl">{COURSE_PRICE}</p>
            <p className="mt-2 text-sm text-muted-foreground">One-time payment. Lifetime access.</p>
            <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left">
              {included.map((b) => (
                <li key={b.title} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                  <span>{b.title}</span>
                </li>
              ))}
            </ul>
            <EnrolButton className="mt-8 w-full" label="Enrol now" />
            <SecuredByRazorpay className="mt-4 justify-center" />
          </div>
        </div>
      </section>

      {/* Done with you */}
      <section className="border-t border-border py-12 md:py-16">
        <div className="container">
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-2xl">
              <Eyebrow>Rather have us do it with you?</Eyebrow>
              <h2 className="font-display text-xl font-semibold leading-snug md:text-2xl">The Kickstarter Program: your store, content and ads, built by our team in 3 months.</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">Starts from ₹3.5L + GST.</p>
            </div>
            <Link
              to="/fashion/kickstarter"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90"
            >
              See the Kickstarter Program <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      <ClosingBand
        title="Stop collecting tips."
        accent="Start building, step by step."
        text={`${COURSE_STATS.lessons} lessons, ${COURSE_STATS.worksheets} worksheets and templates, and the Skool community. ${COURSE_PRICE}, one time.`}
        cta={<EnrolButton className="w-full sm:w-auto" />}
      >
        <SecuredByRazorpay dark className="mt-5 justify-center" />
        <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-[#FBFAF9]/50">
          This site is not part of the Facebook website or Meta Platforms, Inc., and is not endorsed by Meta. WePix Digital Media LLP does not promise any specific result. Results depend on your product, your work and many other factors.
        </p>
      </ClosingBand>
    </Layout>
  );
}
