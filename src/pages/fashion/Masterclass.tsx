/**
 * Fashion Masterclass: /fashion/masterclass (old /academy/webinar, /masterclass, /masterclasses redirect here)
 *
 * Plan: vault Knowledge/Website/Page Copy - Fashion Masterclass.md. Content from Abdul's old live
 * landing page (abdulnavas.com, pasted 9 Nov 2026) plus the Razorpay copy, built with defaults.
 *
 * Left out on purpose: "LIVE" and the 24 Oct date (it is a replayed session now), "Only 17 seats left"
 * and "Starts in Live Now" (not real: false urgency is a banned dark pattern in India), and the
 * "₹2,999 for others" strike price (a reference price nobody pays). Add any of them back only if
 * they become true.
 *
 * Next-session timers (Abdul, 9 Nov 2026): hero, price card, How it works and the closing band, from
 * src/lib/masterclassSessions.ts (webinar.gg Just-in-Time sessions every hour). Real times, not false urgency.
 *
 * Funnel: "Book your slot · ₹299" goes to the Razorpay Payment Page. Razorpay's webhook calls
 * /api/masterclass-paid, which emails the webinar.gg join link through Resend.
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
  ResultsBand,
  Reveal,
  SECTION,
  type Audience,
  type Fact,
} from "@/components/offer/OfferBlocks";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { SecuredByRazorpay } from "@/components/offer/SecuredByRazorpay";
import { NextSession } from "@/components/shared/NextSession";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Calculator,
  CalendarRange,
  Check,
  ClipboardCheck,
  FileText,
  Layers,
  Megaphone,
  Rocket,
  Shirt,
  Sparkles,
  Store,
  Users,
} from "lucide-react";

const MASTERCLASS_PAY_URL = "https://rzp.io/rzp/ondemand-masterclass";
const PRICE = "₹299";

/** The one red button on this page: pays on Razorpay (not the call form). */
function SlotButton({ className, label = `Book your slot · ${PRICE}` }: { className?: string; label?: string }) {
  return (
    <a
      href={MASTERCLASS_PAY_URL}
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

const facts: Fact[] = [
  { label: "Length", value: "3 hours" },
  { label: "Language", value: "Tamil (தமிழ்)" },
  { label: "Price", value: PRICE },
  { label: "Join", value: "Link by email, minutes after you pay" },
];

const bonuses = [
  { icon: BarChart3, name: "KPI Tracking Sheet" },
  { icon: FileText, name: "Fashion Brand SOP Templates" },
  { icon: Calculator, name: "Product Pricing Calculator" },
  { icon: CalendarRange, name: "Collection Planning Template" },
  { icon: ClipboardCheck, name: "Ad Campaign Checklist" },
  { icon: Users, name: "Lifetime founder community on Skool" },
];

const learn = [
  { icon: Layers, title: "Fashion brand operating system", text: "How the store, content, ads and numbers fit together, so the brand runs on a system instead of guesswork." },
  { icon: Shirt, title: "Product selection strategy", text: "Which products to lead with, and how to price them so the margins work." },
  { icon: Sparkles, title: "Instagram content engine", text: "What to post so followers turn into buyers, not just likes." },
  { icon: Megaphone, title: "Meta ads sales framework", text: "The ad structure that brings sales, and how Meta's Andromeda update changes what you shoot." },
  { icon: Rocket, title: "Scaling to steady revenue", text: "How brands move from one-off spikes to steady monthly sales, with a 90-day plan for yours." },
  { icon: Store, title: "Real stories, good and bad", text: "Success and failure stories from Abdul's brands that most courses never talk about." },
];

/** From Abdul's old masterclass page (published testimonials), trimmed, words unchanged. */
const testimonials = [
  {
    quote:
      "Before working with Abdul, we were mainly selling through Instagram DMs and struggling to scale beyond small monthly orders. Within a short period, our brand crossed ₹20+ Lakhs in online sales. The biggest change was moving from random marketing to a clear system that actually drives consistent orders.",
    name: "Sathya",
    role: "Founder",
  },
  {
    quote:
      "We had good products but our online sales were inconsistent. Once we implemented the system, the brand crossed ₹10 Lakhs in online sales. What I appreciated most was the clarity and practical approach instead of generic marketing advice.",
    name: "Fina",
    role: "Founder & CEO",
  },
  {
    quote:
      "Our biggest challenge was turning followers into actual customers. After implementing the strategies, Pearloze crossed ₹10+ Lakhs in online sales. The framework we learned helped us understand how real fashion brands scale online.",
    name: "Nilasheenee",
    role: "Entrepreneur, Pearloze",
  },
];

const audiences: Audience[] = [
  { icon: Store, title: "Boutique owners going online", text: "Your shop sells. Now you want a brand that sells across India." },
  { icon: Users, title: "Founders stuck on DMs", text: "Orders come one conversation at a time, and growth has stalled." },
  { icon: Sparkles, title: "Brand starters", text: "You have the product idea and want to build it the right way from day 1." },
];

const notFor = [
  "You want a get-rich-quick scheme. This is learn, test and implement.",
  "You won't act on what you learn.",
  <>
    You want someone to do it all for you.{" "}
    <Link to="/fashion/kickstarter" className="font-medium text-foreground underline underline-offset-4">
      Kickstarter
    </Link>{" "}
    does that.
  </>,
];

const steps = [
  { title: `Pay ${PRICE} on Razorpay`, text: "Your name, email and WhatsApp number. Takes a minute." },
  { title: "Get your join link by email", text: "It arrives within a few minutes. Check Promotions or Spam if you don't see it." },
  { title: "Join at the next session time", text: "Sessions start every hour, on the hour. Open the link, pick a time, and you're in. 3 hours, in Tamil." },
];

const faqs = [
  { q: "What language is it in?", a: "Tamil (தமிழ்)." },
  { q: "How long is it?", a: "3 hours." },
  { q: "When is the session?", a: "Every hour, on the hour (India time). When you open your join link, pick one of the upcoming times. You can join up to 10 minutes after it starts." },
  { q: "How do I get the join link?", a: "By email, a few minutes after you pay. Check Promotions or Spam if you don't see it." },
  { q: "I paid but didn't get the email.", a: "WhatsApp us on +91 93423 66970 with your payment details and we'll send it right away." },
  { q: "Can I share my link?", a: "No. Your ticket is for your registered email and phone number only." },
  { q: "Can I get a refund?", a: "Yes, within 30 days, if you attend the session and feel you didn't get value. There's no refund if you don't attend." },
  { q: "Will this guarantee sales?", a: "No. It shares what has worked for the brands we run and work with. Results depend on your product, your work and many other things." },
];

export default function Masterclass() {
  const lite = useLiteMotion();

  const heroCard = (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Included with your ticket</p>
      <ul className="mt-4 space-y-3">
        {bonuses.map((b) => (
          <li key={b.name} className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-text">
              <b.icon size={16} aria-hidden="true" />
            </span>
            <span className="text-[0.9375rem] font-medium leading-snug">{b.name}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-border pt-5">
        <p className="font-display text-4xl font-semibold tracking-tight">{PRICE}</p>
        <p className="mt-1 text-sm text-muted-foreground">One ticket, 3 hours, all bonuses included.</p>
        <NextSession className="mt-3" />
      </div>
      <SecuredByRazorpay className="mt-5 border-t border-border pt-5" />
    </div>
  );

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="Masterclass by Abdul Navas · 3 hours · Tamil"
        headline="Build your fashion brand"
        accent="from scratch."
        dream="Learn the system modern fashion brands use to get steady online sales."
        lead="A 3-hour session in Tamil by Abdul Navas, founder of WePix Digital Media, Tirupur. The brand system, the ad structure that sells, and lessons from brands that worked and brands that didn't."
        secondary={{ href: "#learn", label: "See what you'll learn" }}
        underButtons={
          <>
            <NextSession className="mb-1" />
            <p>Pay {PRICE} on Razorpay. Your join link arrives by email within a few minutes.</p>
            <SecuredByRazorpay className="mt-3" />
          </>
        }
        facts={facts}
        aside={heroCard}
        primary={<SlotButton className="w-full sm:w-auto" />}
      />

      <ProblemBlock
        lite={lite}
        story="You have good products. Sales still come one DM at a time, and every month feels like starting over."
        reframe="The product isn't the problem. The missing system is."
        causes={["Random posting.", "Ads without a structure.", "No numbers to steer by."]}
      />

      {/* What you'll learn */}
      <section id="learn" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>What you'll learn</Eyebrow>
            <h2 className={H2}>Six things you'll walk away with in 3 hours</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {learn.map((l) => (
              <div key={l.title} className="h-full rounded-2xl border border-border bg-card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
                  <l.icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{l.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{l.text}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-8">
            <SlotButton className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* Proof: what founders said, then the numbers */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>From founders</Eyebrow>
            <h2 className={H2}>What founders said after working with Abdul</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <p className="text-sm text-brand-text" aria-label="5 out of 5 stars">
                  ★★★★★
                </p>
                <blockquote className="mt-3 flex-1 text-[0.9375rem] leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-5 border-t border-border pt-4 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted-foreground"> · {t.role}</span>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <ResultsBand lite={lite} />

      <AudienceSection lite={lite} heading="For fashion founders who are serious about building" audiences={audiences} notFor={notFor} />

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
              className="mx-auto aspect-square w-full max-w-[320px] scale-[1.04] rounded-full object-cover"
            />
            </div>
          </div>
          <div className="md:col-span-7">
            <Eyebrow>Your mentor</Eyebrow>
            <h2 className={H2}>Abdul Navas</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Abdul is a fashion brand consultant and the founder of WePix Digital Media in Tirupur. He works with boutique owners, saree
              brands and fashion startups to build online businesses on a clear system: content, Shopify and Meta ads, working together.
            </p>
            <ul className="mt-6 space-y-3">
              {["Works with clothing and jewellery brands every day", "Founder of WePix Digital Media, Tirupur", "Teaches in Tamil, from real brand work"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className={H2}>Three steps to your seat</h2>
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
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <SlotButton className="w-full sm:w-auto" />
            <NextSession />
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      <ClosingBand
        title="Stop guessing."
        accent="Start building your brand."
        text={`3 hours, in Tamil, ${PRICE}. Your join link arrives by email within a few minutes of paying.`}
        cta={<SlotButton className="w-full sm:w-auto" />}
      >
        <div className="mt-4 flex justify-center">
          <NextSession tone="dark" />
        </div>
        <SecuredByRazorpay dark className="mt-3 justify-center" />
        <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-[#FBFAF9]/50">
          This site is not part of the Facebook website or Meta Platforms, Inc., and is not endorsed by Meta. WePix Digital Media LLP does
          not promise any specific result. Results depend on your product, your work and many other factors.
        </p>
      </ClosingBand>
    </Layout>
  );
}
