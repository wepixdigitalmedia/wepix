/**
 * Scale Program and Mastermind: /fashion/scale
 *
 * Copy source: vault Knowledge/Website/Page Copy - Scale.md (v1, 9 Nov 2026). Built "with defaults"
 * (Abdul): every line still marked CONFIRM in the copy file is left off this page.
 *
 * Facts from Abdul: Scale is 6 months, from ₹5L + GST (starts from, Abdul 9 Nov 2026), for fashion brands selling ₹20L to ₹1Cr a month.
 * Mastermind is the top tier above Scale: everything in Scale plus Abdul working with the founder
 * directly (3 days in person every month, a weekly 1:1 online call on demand, Abdul plans content
 * and ads and handles tech setup himself), ₹15L, 6 months, 2 new brands a month.
 *
 * Hormozi structure: pain first, the Andromeda era, proof, who it's for, the four questions,
 * Kickstarter vs Scale, bonuses with values, then two plans side by side (Mastermind anchors Scale).
 * Targets are targets, never promises (DESIGN.md 10.3.4).
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { AndromedaEra } from "@/components/shared/AndromedaEra";
import {
  AudienceSection,
  BonusBand,
  BookCall,
  ClosingBand,
  Eyebrow,
  IntakeNote,
  FaqSection,
  H2,
  OfferHero,
  ProblemBlock,
  QuestionsSection,
  ResultsBand,
  Reveal,
  SECTION,
  type Audience,
  type Fact,
  type Question,
} from "@/components/offer/OfferBlocks";
import { MASTERMIND, MASTERMIND_INTAKE, bonusTotal, intakeStatus, rupees, type BonusKey } from "@/content/offers";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Check,
  Crown,
  Gem,
  Layers,
  MessageSquare,
  Minus,
  ShoppingBag,
  Timer,
  TrendingUp,
  UserRound,
  Users,
  Workflow,
} from "lucide-react";

const MONTHS = 6;
const BONUS_KEYS: BonusKey[] = ["adAngleEngine", "morningDashboard", "andromedaPlaybook"];
const BONUS_WORTH = rupees(bonusTotal(BONUS_KEYS, MONTHS));

const weDo = [
  "Creative testing plan built for Andromeda V2",
  "Ad video editing",
  "Meta ads, scaled and watched daily",
  "Funnels that turn ad clicks into buyers",
  "Your numbers every morning, a weekly call",
  "Replies within 24 hours on working days",
];
const youDo = ["Shoot from our plan", "Approve within 48 hours"];

const facts: Fact[] = [
  { label: "Length", value: "6 months" },
  { label: "For", value: "Brands at ₹20L to ₹1Cr a month" },
  { label: "Category", value: "Clothing and jewellery" },
  { label: "Team", value: "One team in Tirupur" },
];

const audiences: Audience[] = [
  {
    icon: TrendingUp,
    title: "Stuck between ₹20L and ₹30L",
    text: "Sales are real but flat. Every push in budget pushes ROAS down.",
  },
  {
    icon: ShoppingBag,
    title: "One bestseller carries the brand",
    text: "Most sales come from one product or one ad. When it tires, the whole month suffers.",
  },
  {
    icon: UserRound,
    title: "Growing, but it all runs through you",
    text: "You approve every ad, read every number and chase every vendor yourself.",
  },
];

const notFor = [
  <>
    You sell under ₹20L a month.{" "}
    <Link to="/fashion/kickstarter" className="font-medium text-foreground underline underline-offset-4">
      Kickstarter
    </Link>{" "}
    fits you better.
  </>,
  "You want guaranteed ROAS. We promise the work, not the result.",
  "You can't shoot fresh content every month from our plan.",
  "You don't want to share your Meta and Shopify numbers with us.",
];

const questions: Question[] = [
  {
    q: "Will it be worth the money?",
    worries: [
      {
        icon: BarChart3,
        problem: "More budget just makes ROAS worse.",
        fix: "We scale what the numbers prove, one step at a time, and cut what doesn't hold. Budget follows winners, not hope.",
      },
      {
        icon: Users,
        problem: "I'm already paying an agency, an editor and a freelancer.",
        fix: "One WePix team runs testing, editing, ads and funnels, with one weekly call and one Cliq channel.",
      },
    ],
  },
  {
    q: "Will it work for my brand?",
    worries: [
      {
        icon: Workflow,
        problem: "My ads die after a week.",
        fix: "An Andromeda V2 testing system: new angles in the volume and variety Meta rewards, tired ads replaced before results drop.",
      },
      {
        icon: Layers,
        problem: "Only one product really sells.",
        fix: "Angles built for your next products too, so the brand stops leaning on one bestseller.",
      },
      {
        icon: Gem,
        problem: "I sell jewellery.",
        fix: "The plan changes for jewellery: detail, styling on skin, gifting and occasions. The system is the same.",
      },
    ],
  },
  {
    q: "How long before something changes?",
    worries: [
      {
        icon: Timer,
        problem: "Six months is a long time to wait.",
        fix: "Nothing waits six months. You see every number from your first week, and every week we tell you what we changed and why.",
      },
    ],
  },
  {
    q: "How much of my time will this eat?",
    worries: [
      {
        icon: MessageSquare,
        problem: "I'm still in every decision.",
        fix: "Your numbers arrive every morning and decisions come to you once a week as a short list, not a pile.",
      },
      {
        icon: Users,
        problem: "I'll be chasing people for updates.",
        fix: "Your own Cliq channel with the whole team, with set reply times.",
      },
    ],
  },
];

const compare: { row: string; kickstarter: string; scale: string }[] = [
  { row: "Stage", kickstarter: "Launching online", scale: "Selling ₹20L to ₹1Cr a month" },
  { row: "Length", kickstarter: "3 months", scale: "6 months" },
  { row: "Creative", kickstarter: "First content plan for Andromeda V2", scale: "An Andromeda V2 testing system, at volume" },
  { row: "Ads", kickstarter: "Launch and find first winners", scale: "Scale winners step by step, watched daily" },
  { row: "Funnels", kickstarter: "Store and ads", scale: "Store, ads and funnels" },
  { row: "Reporting", kickstarter: "Morning numbers, weekly call", scale: "Morning numbers, weekly call" },
  { row: "Price", kickstarter: "From ₹3.5L + GST", scale: "From ₹5L + GST, or Mastermind ₹15L" },
];

const scaleIncludes = [
  "Andromeda V2 creative testing system",
  "Ad videos edited by WePix from your raw footage",
  "Meta ads scaled and watched daily",
  "Funnels that turn ad clicks into buyers",
  "Morning numbers, weekly call and your own Cliq channel",
  `Bonuses worth ${BONUS_WORTH}`,
];

const notIncluded = [
  "Your Meta ad budget, paid by you directly to Meta",
  "Shopify plan and paid apps, billed to your own account",
  "Shipping and payment gateway charges",
  "Photo and video shoots: you shoot from our plan. WePix AI Studio is available separately, from ₹50,000 for 10 AI videos.",
  "Social media: posting, captions and replies are handled by your team",
];

const faqs = [
  {
    q: "Who is Scale for?",
    a: "Clothing and jewellery brands selling ₹20L to ₹1Cr a month. If you sell under ₹20L a month, Kickstarter is the better fit.",
  },
  {
    q: "What's the difference between Scale and Mastermind?",
    a: "Same team and the same system. In Mastermind, Abdul, the founder of WePix, also works with you directly: 3 days in person every month, a weekly 1:1 online call when you need it, and he plans your content and ads and handles your tech setup himself. We take only 2 Mastermind brands a month.",
  },
  {
    q: "Will you take my brand to ₹1Cr?",
    a: "We can't promise that, and no honest agency can. Scale is built for brands going from ₹20L to ₹1Cr a month. What we promise is the work, every week, with numbers you can see.",
  },
  { q: "How long is it?", a: "6 months, for both Scale and Mastermind." },
  {
    q: "How much does it cost?",
    a: "Scale starts from ₹5L + GST for 6 months. Mastermind is ₹15L for 6 months. Your exact quote depends on your scope and comes in writing after the call. Your Meta ad budget is separate and goes straight to Meta.",
  },
  {
    q: "Do you shoot the content?",
    a: "No. We plan it for Meta's Andromeda V2 with our ads framework tool, you shoot it, and we edit the ad videos. WePix AI Studio is available separately if you want AI videos.",
  },
  { q: "Do you manage our Instagram page?", a: "No. Your team runs your social media. We focus on what sells: testing, ad videos, Meta ads and funnels." },
  { q: "Who owns the ad account, store and content?", a: "You do, always." },
  { q: "Can I move from Kickstarter to Scale?", a: "Yes. Brands that finish Kickstarter can move straight to Scale." },
  {
    q: "How fast do you reply?",
    a: "Within 2 to 24 hours, Monday to Friday, 10 am to 6 pm, in your own Cliq channel with the team. Weekends and public holidays excluded.",
  },
  { q: "What happens on the call?", a: "30 minutes with our team. We look at your account with you and tell you honestly which plan fits, or if neither does." },
];

export default function Scale() {
  const lite = useLiteMotion();
  const mastermindIntake = intakeStatus(MASTERMIND_INTAKE);
  const inPersonTotal = MASTERMIND.inPersonDaysPerMonth * MASTERMIND.months;

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="Scale · Andromeda-era growth system"
        headline="You've reached ₹20L a month. Now build the system"
        accent="for ₹1Cr."
        dream="A brand that keeps growing without waiting on you for every decision."
        lead="For clothing and jewellery brands already selling ₹20L to ₹1Cr a month. We run your creative testing, your ad videos, your Meta ads and your funnels, and show you the numbers every week. You approve and run the business."
        secondary={{ href: "#plans", label: "See the two plans" }}
        underButtons="30 minutes. We look at your account and tell you honestly which plan fits, or if neither does."
        weDo={weDo}
        youDo={youDo}
        facts={facts}
      />

      <ProblemBlock
        lite={lite}
        story="You hit ₹20L a month. Then it stopped moving."
        reframe="The brand isn't the problem. It outgrew the system that got it here."
        causes={["More budget, worse ROAS.", "The same five ads, tired.", "Every decision waits for you."]}
      />

      <AndromedaEra
        closingLine={
          <>
            That's why Scale runs a <span className="font-semibold">creative testing system</span>, not more budget behind the same ads.
          </>
        }
      />

      <ResultsBand lite={lite} firstBrands={["Le'moon Baby", "Yazhili Collections"]} />

      <AudienceSection lite={lite} heading="Built for brands that have already proved the product" audiences={audiences} notFor={notFor} />

      <QuestionsSection lite={lite} questions={questions} />

      {/* Kickstarter vs Scale */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Kickstarter or Scale</Eyebrow>
            <h2 className={H2}>What changes when you're already selling</h2>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-border text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground md:text-sm">
              <div className="p-3 md:p-5" />
              <div className="p-3 md:p-5">Kickstarter</div>
              <div className="bg-brand/5 p-3 text-brand-text md:p-5">Scale</div>
            </div>
            {compare.map((c, i) => (
              <div
                key={c.row}
                className={cn(
                  "grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] text-sm leading-snug md:text-[0.9375rem]",
                  i < compare.length - 1 && "border-b border-border",
                )}
              >
                <div className="p-3 font-medium md:p-5">{c.row}</div>
                <div className="p-3 text-muted-foreground md:p-5">{c.kickstarter}</div>
                <div className="bg-brand/5 p-3 font-medium md:p-5">{c.scale}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BonusBand lite={lite} keys={BONUS_KEYS} months={MONTHS} programme="Scale and Mastermind" />

      {/* Two plans: Mastermind sits beside Scale (Hormozi: a premium tier anchors the core offer) */}
      <section id="plans" className={cn(SECTION, "scroll-mt-28")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Investment</Eyebrow>
            <h2 className={H2}>Two ways to grow. Pick how close you want Abdul.</h2>
          </div>
          <Reveal lite={lite} distance={28} duration={0.8} threshold={0.15} className="mt-10 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
            {/* Scale */}
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">6 months</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Scale Program</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">The full WePix team and system, built for your next stage.</p>
              <ul className="mt-6 flex-1 space-y-3">
                {scaleIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                    <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-border pt-6">
                <p className="text-sm text-muted-foreground">Starts from</p>
                <p className="mt-1 font-display text-5xl font-semibold tracking-tight">
                  ₹5L<span className="ml-2 text-xl font-medium text-muted-foreground">+ GST</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">For the full 6 months. Your exact quote depends on your scope and comes in writing after the call.</p>
                <BookCall className="mt-6 w-full" />
              </div>
            </div>

            {/* Mastermind */}
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#110F0E] p-6 text-[#FBFAF9] md:p-8">
              <span className="absolute inset-x-0 top-0 h-1 bg-brand" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#958C83]">6 months</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">
                  <Crown size={13} aria-hidden="true" /> Abdul works with you directly
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Mastermind</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#FBFAF9]/70">For founders who want WePix's founder in the room.</p>
              <ul className="mt-6 flex-1 space-y-3">
                <li className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <Check className="mt-1 shrink-0 text-[#F04444]" size={16} strokeWidth={2.75} aria-hidden="true" />
                  <span>Everything in the Scale Program</span>
                </li>
                <li className="pt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#958C83]">Plus Abdul, directly</li>
                {MASTERMIND.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3 text-[0.9375rem] font-medium leading-relaxed">
                    <Check className="mt-1 shrink-0 text-[#F04444]" size={16} strokeWidth={2.75} aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-white/[0.06] px-4 py-3 text-sm leading-relaxed text-[#FBFAF9]/80">
                That's <span className="font-semibold text-[#FBFAF9]">{inPersonTotal} days in person</span> with Abdul over your{" "}
                {MASTERMIND.months} months, plus a 1:1 call every week.
              </p>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-display text-5xl font-semibold tracking-tight">₹15L</p>
                <p className="mt-2 text-sm text-[#FBFAF9]/60">For the full 6 months.</p>
                <BookCall className="mt-6 w-full" />
                <IntakeNote
                  intake={mastermindIntake}
                  dark
                  what="Mastermind brands"
                  reason="so Abdul can give each one his time"
                  className="mt-4"
                />
              </div>
            </div>
          </Reveal>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Your exact quote comes in writing after the call.</p>

          <div className="mt-8 rounded-2xl border border-border p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold">Not included, said plainly</h3>
            <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-8">
              {notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <Minus className="mt-1 shrink-0 text-muted-foreground" size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      <ClosingBand
        title="You built a brand that sells."
        accent="Now build one that scales."
        text="Book a 30-minute call with us. We'll look at your account with you and tell you honestly which plan fits."
      >
        <IntakeNote
          intake={mastermindIntake}
          dark
          what="Mastermind brands"
          reason="so Abdul can give each one his time"
          className="mt-6 justify-center"
        />
      </ClosingBand>
    </Layout>
  );
}
