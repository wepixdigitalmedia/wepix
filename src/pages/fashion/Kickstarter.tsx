/**
 * Kickstarter Program: /fashion/kickstarter
 *
 * Copy source: vault Knowledge/Website/Page Copy - Kickstarter v5 draft.md (v5, 9 Nov 2026), the
 * Hormozi voice pass on top of v4. Built on Alex Hormozi's $100M Offers rules: pain in the buyer's
 * own words, problems sorted under the four value-equation questions, a first-7-days win, proof
 * before the ask (live angle demo on every call), named bonuses that each kill one doubt, stack
 * before the price.
 * No outcome guarantees (DESIGN.md 10.3.1). The On-Time Launch Promise is a service guarantee on
 * our own work: store live in 3 weeks or 4 weeks of ad management free (Abdul, 9 Nov 2026).
 * Client results, bonus values and the 10-brand monthly intake come from src/content/offers.ts.
 *
 * Motion: React Bits (DESIGN.md 9). One gentle headline rise and calm reveals. No hover
 * spotlight on cards and no magnet on buttons (Abdul, 9 Nov 2026). On phones and with reduced motion the hero text is plain and the magnet is off
 * (DESIGN.md 14.1), so nothing waits on JavaScript.
 *
 * Left off until Abdul confirms: payment terms, minimum ad budget, ad videos per month, team photos,
 * batch start dates, numbers row.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { AndromedaEra } from "@/components/shared/AndromedaEra";
import {
  AudienceSection,
  BonusBand,
  BONUSES,
  BookCall,
  Card,
  ClosingBand,
  Eyebrow,
  FaqSection,
  H2,
  IntakeNote,
  OfferHero,
  ProblemBlock,
  QuestionsSection,
  REVEAL,
  ResultsBand,
  Reveal,
  SECTION,
  type Audience,
  type Fact,
  type Question,
} from "@/components/offer/OfferBlocks";
import { LAUNCH_PROMISE, bonusTotal, intakeStatus, rupees, type BonusKey } from "@/content/offers";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Check,
  Clapperboard,
  ClipboardList,
  Gem,
  Megaphone,
  MessageSquare,
  Minus,
  Radar,
  ShieldCheck,
  ShoppingBag,
  Store,
  Timer,
  Users,
  Workflow,
} from "lucide-react";

const PRICE = "₹3.5L";

const HEADLINE = "Launch your fashion brand online";

/** Hormozi: sell the destination and how others will see them. A picture, not a sales promise (DESIGN.md 10.3). */
const DREAM = "Become the brand customers find, trust and come back to, while you run the business.";

const HERO_LEAD =
  "For clothing and jewellery brands with products ready and no system to sell them. We build your store, plan every ad, edit your ad videos and run your Meta ads. You shoot from our plan and approve. That's your whole job.";

/** Hormozi: the pain is the pitch. Their situation first, then the reframe, then the three causes. */
const PROBLEM_STORY =
  "You've put lakhs into stock. Orders come one at a time through DMs. The last agency boosted a few posts and sent you a PDF.";
const PROBLEM_REFRAME = "The product isn't the problem. The system around it is.";
const PROBLEM_CAUSES = ["A store that doesn't convert.", "Ads that die in a week.", "Nobody watching the numbers."];

const weDo = [
  "Shopify store",
  "Content plan built for Andromeda V2",
  "Ad video editing",
  "Meta ads for 3 months",
  "Your numbers every morning",
  "Replies within 24 hours on working days",
];
const youDo = ["Shoot from our plan", "Approve within 48 hours"];

const facts: Fact[] = [
  { label: "Length", value: "3 months" },
  { label: "How", value: "You shoot, we do the rest" },
  { label: "For", value: "Clothing and jewellery brands" },
  { label: "Team", value: "One team in Tirupur" },
];

const audiences: Audience[] = [
  {
    icon: ShoppingBag,
    title: "Products ready, no store yet",
    text: "You have a collection and a name. You need a store that looks premium and a way to get the first orders.",
  },
  {
    icon: Store,
    title: "Selling offline, going online",
    text: "Your boutique, showroom or factory already sells. Now you want a brand that sells across India while you run the business.",
  },
  {
    icon: Megaphone,
    title: "Stuck on DMs and WhatsApp",
    text: "Every order is a conversation. You want a store, ads and numbers you can trust.",
  },
];

const notFor = [
  "You want someone to post on your Instagram every day. Your team runs social media.",
  "Your products or stock aren't ready yet.",
  "You can't shoot content from a plan, with your team or a photographer.",
  "You already sell ₹20L or more a month. The Scale Program fits you better.",
];

/** Hormozi's four value-equation questions, each with the worries a brand owner says out loud. */
const questions: Question[] = [
  {
    q: "Will it be worth the money?",
    worries: [
      {
        icon: Store,
        problem: "My store looks fine but doesn't sell.",
        fix: "A Shopify store built for phones first, with COD, payments and shipping set up the way Indian buyers expect.",
      },
      {
        icon: Clapperboard,
        problem: "My videos don't look like ads.",
        fix: "You send the raw footage. We edit it into ready-to-run ad videos, cut to the hooks in your plan.",
      },
      {
        icon: Users,
        problem: "I'll pay for four people and manage all four.",
        fix: "One WePix team does the store, the plan, the editing and the ads. One Cliq channel with set reply times, one weekly call.",
      },
    ],
  },
  {
    q: "Will it work for my brand?",
    worries: [
      {
        icon: ClipboardList,
        problem: "I don't know what to shoot.",
        fix: "A content plan made with our ads framework tool: angles, hooks, formats and how many of each, with scripts and shot lists.",
      },
      {
        icon: Workflow,
        problem: "My ads die after a week.",
        fix: "Our Andromeda V2 playbook: creatives in the volume and variety Meta rewards, tired ads replaced before results drop.",
      },
      {
        icon: Radar,
        problem: "Meta doesn't learn from my sales.",
        fix: "Meta pixel and Conversions API set up and tested before a single rupee goes into ads.",
      },
      {
        icon: Gem,
        problem: "I sell jewellery, not clothing.",
        fix: "The plan changes for jewellery: close-up detail, styling on skin, gifting and occasion angles. The store and ads work the same way.",
      },
    ],
  },
  {
    q: "How long before something happens?",
    worries: [
      {
        icon: Timer,
        problem: "Agencies take months just to get started.",
        fix: "Your first ad angles are in your hands by day 7. Store and content plan in month 1. Ads live in month 2.",
      },
    ],
  },
  {
    q: "How much of my time will this eat?",
    worries: [
      {
        icon: MessageSquare,
        problem: "I'll be chasing people for updates.",
        fix: "Your numbers land on your phone every morning. You never have to ask \"how are the ads doing?\"",
      },
      {
        icon: BarChart3,
        problem: "I don't know which number to watch.",
        fix: "Your own Meta KPI dashboard, plus a weekly call where we tell you what we're changing next and why.",
      },
    ],
  },
];

/** Hormozi: an early emotional win keeps the client in while the big result builds. Confirmed by Abdul. */
const firstWeek = [
  {
    day: "Day 1",
    title: "Kickoff",
    text: "Kickoff call. Your own Zoho Cliq channel with the whole team goes live, with set reply times.",
  },
  {
    day: "Day 2 to 3",
    title: "Brand and buyer session",
    text: "Who buys from you, why they buy, and what stops them.",
  },
  {
    day: "By day 7",
    title: "Your first ad angles",
    text: "Your first set of ad angles from the Ad Angle Engine, so you see the plan taking shape before anything is shot.",
  },
];

const months = [
  {
    n: "1",
    title: "Build",
    text: "Brand and buyer session. Shopify store built. Your first Andromeda V2 content plan, with scripts and shot lists, and your team shoots from it. Tracking tested before a rupee goes into ads.",
    inHand: "A live store, a content plan, your raw footage edited into ad videos.",
  },
  {
    n: "2",
    title: "Launch",
    text: "Ads go live. We test angles, creatives and audiences, and cut what doesn't work fast. Your Meta KPI dashboard goes live.",
    inHand: "Running ads, your morning numbers, a weekly \"what we changed\" note.",
  },
  {
    n: "3",
    title: "Optimise",
    text: "More budget behind what's working, a new content plan for the angles that won, and store fixes from real visitor data.",
    inHand: "A full report, a clear next step, and the Handover Playbook.",
  },
];

/** Hormozi: proof before the ask. The strongest proof is a result before they buy. */
const demoSteps = [
  "You show us one of your products.",
  "We run it through our Ad Angle Engine, live, on the call.",
  "You leave with ad angles for that product, whether you sign or not.",
];

const BONUS_KEYS: BonusKey[] = ["adAngleEngine", "morningDashboard", "andromedaPlaybook", "handoverPlaybook"];

const stack = [
  "Shopify store, designed, built and set up",
  "Andromeda V2 content plan with scripts and shot lists",
  "Ad videos edited by WePix from your raw footage",
  "Meta ads launched, tested and managed for 3 months",
  "Meta pixel and Conversions API set up and tested",
  "Weekly review call and your own Cliq channel with the team",
  "Replies within 2 to 24 hours, Monday to Friday, 10 am to 6 pm",
];

const notIncluded = [
  "Your Meta ad budget, paid by you directly to Meta",
  "Shopify plan and paid apps, billed to your own account",
  "Shipping and payment gateway charges",
  "Photo and video shoots: you shoot from our plan. WePix AI Studio is available separately, from ₹50,000 for 10 AI videos.",
  "Social media: posting, captions and replies are handled by your team",
];

const yourPart = [
  "Shoot the content in your plan, on the dates we agree, and send us the raw footage",
  "Run your own social media pages",
  "Send brand details, logo and old photos in week 1",
  "Approve within 48 hours, so we stay on schedule",
  "Have the ad budget ready from month 2",
  "Name one person who can make decisions",
];

const faqs = [
  {
    q: "Who is the Kickstarter Program for?",
    a: "New clothing and jewellery brands, and offline brands moving online. If you already sell ₹20L or more a month, the Scale Program is a better fit.",
  },
  { q: "How long is it?", a: "3 months. Month 1 builds, month 2 launches, month 3 optimises. Your first ad angles arrive by day 7." },
  {
    q: `Why does it start at ${PRICE}?`,
    a: "Because it replaces a Shopify developer, a content strategist, a video editor and a Meta ads specialist for 3 months, working as one team with tools we built ourselves. Hiring them separately costs more, and you would manage them yourself.",
  },
  {
    q: "How much does it cost?",
    a: `It starts from ${PRICE} + GST for the full 3 months. Your exact quote depends on your scope and comes in writing after the call. Your Meta ad budget is separate and goes straight to Meta.`,
  },
  {
    q: "Can I see your work before I pay?",
    a: "Yes. On the call we run one of your products through our Ad Angle Engine, live. You leave with ad angles for that product, whether you sign or not.",
  },
  { q: "Do I need a Shopify store already?", a: "No. We build it. If you have one, we review it and rebuild what holds sales back." },
  { q: "Who owns the store, ad account and content?", a: "You do. Everything is set up in your name from day 1." },
  {
    q: "Do you shoot the photos and videos?",
    a: "No. We give you a content plan built for Meta's Andromeda V2 using our ads framework tool: what to shoot, which angles, how many, with scripts and shot lists. You shoot it, we edit the ad videos. If you want AI videos instead, WePix AI Studio is a separate service from ₹50,000 for 10 videos.",
  },
  {
    q: "Do you guarantee sales?",
    a: "No, and no honest agency can. What we promise is the work: a store, a content plan and ads built the way our best-performing brands were, and numbers you can see every morning.",
  },
  {
    q: "What if you miss a deadline?",
    a: `Your store goes live within ${LAUNCH_PROMISE.storeLiveWeeks} weeks of getting your complete brand details, logo, product photos and logins. If we miss that, you get ${LAUNCH_PROMISE.freeAdWeeks} weeks of ad management free. That's our On-Time Launch Promise.`,
  },
  {
    q: "How fast do you reply?",
    a: "Within 2 to 24 hours, Monday to Friday, 10 am to 6 pm, in your own Cliq channel with the team. Weekends and public holidays excluded.",
  },
  {
    q: "I sell jewellery, not clothing. Does this still work?",
    a: "Yes. The content plan changes for jewellery: close-up detail, styling on skin, gifting and occasion angles. The store and ads work the same way.",
  },
  {
    q: "Do you manage our Instagram page?",
    a: "No. Your team runs your social media. We focus on what sells: the store, the ad content plan, the ad videos and the Meta ads.",
  },
  {
    q: "What happens on the call?",
    a: "30 minutes with our team. We look at your products and your goal, run one product through our Ad Angle Engine live, and tell you honestly if Kickstarter fits. No pressure to sign.",
  },
];

export default function Kickstarter() {
  const lite = useLiteMotion();
  const intake = intakeStatus();
  const reveal = REVEAL;

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="Kickstarter · Andromeda-era launch system"
        headline={HEADLINE}
        accent="in 3 months."
        dream={DREAM}
        lead={HERO_LEAD}
        secondary={{ href: "#problems", label: "See what you get" }}
        underButtons="30 minutes. We look at your products and tell you honestly if Kickstarter fits. If it doesn't, we'll say so."
        weDo={weDo}
        youDo={youDo}
        facts={facts}
      />

      {/* 2. The problem: their situation, the reframe, the three causes */}
      <ProblemBlock lite={lite} story={PROBLEM_STORY} reframe={PROBLEM_REFRAME} causes={PROBLEM_CAUSES} />

      {/* 2b. The Andromeda era: why the old playbook stopped working, and why we start with content */}
      <AndromedaEra closingLine={<>That's why Kickstarter starts with a <span className="font-semibold">content plan</span>, not an audience list.</>} />

      {/* 2c. Proof (Hormozi: "Your promise is not a differentiator. Your proof is.") */}
      <ResultsBand lite={lite} />

      {/* 3. Who it's for, and not for */}
      <AudienceSection lite={lite} heading="Built for brands at the starting line" audiences={audiences} notFor={notFor} />

      {/* 4. The four questions (Hormozi's value equation, in the buyer's words) */}
      <QuestionsSection lite={lite} questions={questions} />

      {/* 5. Your first 7 days (Hormozi: an early win, confirmed by Abdul) */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Your first 7 days</Eyebrow>
            <h2 className={H2}>You'll feel the difference in week 1</h2>
          </div>
          <Reveal lite={lite} {...reveal} stagger={0.12} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {firstWeek.map((d, i) => (
              <div
                key={d.day}
                className={cn(
                  "h-full rounded-2xl border bg-card p-6",
                  i === firstWeek.length - 1 ? "border-brand/40" : "border-border",
                )}
              >
                <p
                  className={cn(
                    "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]",
                    i === firstWeek.length - 1 ? "bg-brand text-brand-foreground" : "border border-border",
                  )}
                >
                  {d.day}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold">{d.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{d.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. Month by month: what's in your hand at the end of each month */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Month by month</Eyebrow>
            <h2 className={H2}>What you'll have in hand at the end of each month</h2>
          </div>
          <Reveal lite={lite} {...reveal} stagger={0.12} className="mt-10 grid grid-cols-1 md:grid-cols-3 md:gap-6">
            {months.map((m, i) => (
              <div key={m.n} className="relative flex gap-5 pb-8 last:pb-0 md:block md:pb-0">
                {i < months.length - 1 && <span className="absolute bottom-0 left-5 top-12 w-px bg-border md:hidden" aria-hidden="true" />}
                <span
                  className={cn(
                    "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold",
                    i === 0 ? "bg-brand text-brand-foreground" : "border border-border bg-background",
                  )}
                  aria-hidden="true"
                >
                  {m.n}
                </span>
                <div className="md:mt-5 md:border-t md:border-border md:pt-5">
                  <h3 className="font-display text-xl font-semibold">
                    Month {m.n}. {m.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{m.text}</p>
                  <p className="mt-4 flex items-start gap-2 rounded-xl bg-brand/10 px-3 py-2.5 text-sm leading-relaxed text-brand-deep dark:text-brand-text">
                    <Check className="mt-0.5 shrink-0" size={14} strokeWidth={2.75} aria-hidden="true" />
                    <span>
                      <span className="font-semibold">In your hand:</span> {m.inHand}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7. Proof before the ask: the live angle demo on every call */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <Reveal lite={lite} distance={28} duration={0.8} threshold={0.15}>
            <Card className="">
              <div className="grid grid-cols-1 gap-8 p-6 md:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <Eyebrow>See it before you pay</Eyebrow>
                  <h2 className={H2}>Don't take our word for it. Watch it work on your product.</h2>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                    Every call includes a live run of the Ad Angle Engine, the same tool we use for every Kickstarter brand.
                  </p>
                </div>
                <ol className="space-y-4 lg:col-span-7 lg:self-center">
                  {demoSteps.map((s, i) => (
                    <li key={s} className="flex items-start gap-4">
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold",
                          i === demoSteps.length - 1 ? "bg-brand text-brand-foreground" : "border border-border bg-background",
                        )}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      <span
                        className={cn(
                          "pt-1.5 text-[0.9375rem] leading-relaxed md:text-base",
                          i === demoSteps.length - 1 && "font-semibold",
                        )}
                      >
                        {s}
                      </span>
                    </li>
                  ))}
                  <li className="pt-2">
                    <BookCall className="w-full sm:w-auto" />
                  </li>
                </ol>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* 8. Bonuses: our tools, each kills one doubt (black band) */}
      <BonusBand lite={lite} keys={BONUS_KEYS} months={3} programme="Kickstarter" />

      {/* 9. Investment: the stack first, then the price (Hormozi Law: delay the ask) */}
      <section className={SECTION}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Investment</Eyebrow>
            <h2 className={H2}>Everything you get, in one price</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-12">
            <Reveal lite={lite} distance={28} duration={0.8} threshold={0.15} className="lg:col-span-7">
              <Card className="h-full">
                <div className="flex h-full flex-col p-6 md:p-8">
                  <ul className="space-y-3">
                    {stack.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                        <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                      <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                      <span>
                        <span className="font-semibold">Bonuses worth {rupees(bonusTotal(BONUS_KEYS, 3))}:</span> {BONUS_KEYS.map((k) => BONUSES[k].name).join(", ")}
                      </span>
                    </li>
                  </ul>
                  <IntakeNote intake={intake} className="mt-8" />
                  <div className="mt-6 border-t border-border pt-6 sm:flex sm:items-end sm:justify-between sm:gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Starts from</p>
                      <p className="mt-1 font-display text-5xl font-semibold tracking-tight">
                        {PRICE}
                        <span className="ml-2 text-xl font-medium text-muted-foreground">+ GST</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        For the full 3 months. Your exact quote depends on your scope and comes in writing after the call.
                      </p>
                    </div>
                    <BookCall className="mt-6 w-full shrink-0 sm:mt-0 sm:w-auto" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    On the call we look at your products, run one through the Ad Angle Engine live, and give you a straight answer on fit.
                  </p>
                </div>
              </Card>
            </Reveal>
            <div className="rounded-2xl border border-border p-6 md:p-8 lg:col-span-5">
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

          {/* Risk reversal on our own work, never on sales (DESIGN.md 10.3.1) */}
          <div className="relative mt-4 overflow-hidden rounded-2xl border border-brand/40 bg-card p-6 md:mt-6 md:p-8">
            <span className="absolute inset-y-0 left-0 w-1 bg-brand" aria-hidden="true" />
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                <ShieldCheck size={24} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">Our promise</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">The On-Time Launch Promise</h3>
                <p className="mt-3 max-w-3xl text-base leading-relaxed md:text-lg">
                  Send us your complete brand details, logo, product photos and logins in week 1. Your store goes live within{" "}
                  <span className="font-semibold">{LAUNCH_PROMISE.storeLiveWeeks} weeks</span>. If we miss that date, you get{" "}
                  <span className="font-semibold">{LAUNCH_PROMISE.freeAdWeeks} weeks of ad management free</span>.
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  We don't promise sales, ROAS or revenue. No honest agency can. We promise the work, on the dates we agree.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Your part is small, and after month 3 */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>What we need from you</Eyebrow>
            <h2 className={H2}>Your part is small</h2>
            <ol className="mt-8 space-y-4">
              {yourPart.map((item, i) => (
                <li key={item} className="flex items-start gap-4 text-[0.9375rem] leading-relaxed">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-background text-sm font-semibold"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Eyebrow>After 3 months</Eyebrow>
            <h2 className={H2}>What happens after month 3</h2>
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold">Keep growing with us</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  Move to the{" "}
                  <Link to="/fashion/scale" className="font-medium text-foreground underline underline-offset-4">
                    Scale Program
                  </Link>{" "}
                  (6 months, from ₹5L + GST) when the store is selling and you're ready to grow.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold">Run it yourself</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  Take the Handover Playbook and keep going on your own. The store, the ad account and the content are in your name from
                  day 1.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <FaqSection faqs={faqs} />

      {/* 12. Closing */}
      <ClosingBand
        title="Your stock is ready."
        accent="Let's get it selling."
        text="Every month without a system is another month of stock in the godown. Book a 30-minute call with us. We'll look at your products, show you the angles we'd run, and tell you honestly if Kickstarter fits."
      >
        <IntakeNote intake={intake} dark className="mt-6 justify-center" />
      </ClosingBand>
    </Layout>
  );
}
