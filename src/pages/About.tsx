/**
 * About: /about. Rebuilt 9 Nov 2026 (old page in .audit/About.before.tsx).
 * Plan and answers: vault Knowledge/Website/Page Copy - Works and About.md.
 * Abdul: founder story; 100+ brands, ₹10Cr+ ad spend (as of Nov 2026); Tirupur HQ, partnered co-working spaces in Chennai and Bangalore
 * (no UAE). Hero photo /about-team-photo.webp brought back on Abdul's ask (9 Nov 2026); replace it when a
 * new team photo is shot, since some people in it have left (DESIGN.md 8.1.3).
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { BookCall, ClosingBand, Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { Timeline } from "@/components/academy/AcademyBlocks";
import { COMPANY_STATS } from "@/content/offers";
import { cn } from "@/lib/utils";
import { ArrowRight, Bot, FlaskConical, Gauge, MapPin, Shirt } from "lucide-react";

const story = [
  { when: "2016", what: "Abdul launches Drooling Baby, a kidswear brand, with no marketing experience. It doesn't work, and every mistake becomes a lesson." },
  { when: "2017 to 2018", what: "Flat sales and ads that burn money. Abdul learns digital marketing from scratch, pivots the brand and tries again." },
  { when: "2019", what: "The system finally clicks. Other brand owners start asking for help, and the demand is real." },
  { when: "2020", what: "The D2C boom. Abdul helps fashion brands sell online with ads, content and Shopify stores." },
  { when: "2021", what: "A team forms and WePixStudio, our first AI content tool, is built." },
  { when: "2022", what: "WePix Digital Media LLP is registered. Santhosh Ravichandran builds it with Abdul as co-founder." },
  { when: "2023", what: "We start working from a partnered co-working space in Bangalore, and start teaching what we do." },
  { when: "2024", what: "AI agents join the work: tools that answer, follow up and report every day." },
  { when: "2025", what: "We add a partnered co-working space in Chennai." },
  { when: "2026", what: `${COMPANY_STATS.brandsServed} brands served and ${COMPANY_STATS.adSpendManaged} in ad spend managed. Fashion programmes, B2B, AI Studio and the WePix AI Academy, all from one team.` },
];

const today = [
  { name: "Fashion", text: "Masterclass, Kickstart Course, Kickstarter, Scale and Mastermind for clothing and jewellery brands.", to: "/fashion" },
  { name: "B2B", text: "The B2B Growth Program and AI agents for manufacturers and exporters.", to: "/business" },
  { name: "AI Studio", text: "AI model photos and ad videos, without a shoot.", to: "/ai-studio" },
  { name: "WePix AI Academy", text: "Six months of real agency work for freshers, in our Tirupur office.", to: "/academy" },
];

const values = [
  { icon: FlaskConical, title: "We test with our own money first", text: "We've burnt our own budgets on ads that didn't work. What we sell is what survived." },
  { icon: Bot, title: "AI that ships real work", text: "We use AI where it saves days: content, research, reports. A person checks everything that goes out." },
  { icon: Gauge, title: "Your numbers, every morning", text: "Spend, orders and cost per purchase on one screen, so nobody has to ask for an update." },
  { icon: Shirt, title: "Built in Tirupur", text: "We grew up around the garment trade. We know margins, MOQs and festive seasons from the inside." },
];

const founders = [
  { name: "Abdul Navas", role: "Founder", img: "/team/abdul.webp", to: "/abdul" },
  { name: "Santhosh Ravichandran", role: "Co-founder and CFO", img: "/team/santhosh.webp", to: "/santhosh" },
];

/**
 * 2016 to 2035 line beside the mission (Abdul, 9 Nov 2026: fill the empty right side with a timeline).
 * Years are placed to scale. Solid line = done, dashed red = still to go. "We're here" and the stats are
 * as of COMPANY_STATS.asOf (Nov 2026): update the year, the stats and "years to go" together.
 */
const LINE_START = 2016;
const LINE_END = 2035;
const LINE_NOW = 2026;
const lineAt = (year: number) => ((year - LINE_START) / (LINE_END - LINE_START)) * 100;
const missionStops: { year: number; tag?: string; text: string; kind: "goal" | "now" | "past" }[] = [
  { year: 2035, tag: "Goal", text: "A ₹1,000 crore company", kind: "goal" },
  { year: LINE_NOW, tag: "We're here", text: `${COMPANY_STATS.brandsServed} brands served, ${COMPANY_STATS.adSpendManaged} in ad spend managed`, kind: "now" },
  { year: 2022, text: "WePix Digital Media LLP registered", kind: "past" },
  { year: 2016, text: "Started in Tirupur, with one kidswear brand", kind: "past" },
];

function MissionLine() {
  const now = lineAt(LINE_NOW);
  return (
    <div className="relative min-h-[30rem] lg:min-h-0">
      <div className="absolute inset-x-0 bottom-16 top-3">
        {/* Done: solid. To go: dashed red. */}
        <span className="absolute left-[7px] w-px bg-[#FBFAF9]/35" style={{ top: `${100 - now}%`, bottom: 0 }} aria-hidden="true" />
        <span className="absolute left-[7px] top-0 border-l-[1.5px] border-dashed border-[#F04444]" style={{ bottom: `${now}%` }} aria-hidden="true" />
        <p className="absolute left-8 -translate-y-1/2 text-sm italic text-[#FBFAF9]/60" style={{ top: `${(100 - now) / 2}%` }}>
          {LINE_END - LINE_NOW} years to go
        </p>
        <ol>
          {missionStops.map((s) => (
            <li key={s.year} className="absolute inset-x-0 flex -translate-y-3 gap-4" style={{ top: `${100 - lineAt(s.year)}%` }}>
              <span className="mt-[4.5px] flex h-[15px] w-[15px] shrink-0 items-center justify-center" aria-hidden="true">
                {s.kind === "goal" && <span className="h-[15px] w-[15px] rounded-full border-2 border-[#F04444] bg-[#110F0E]" />}
                {s.kind === "now" && <span className="h-[13px] w-[13px] rounded-full bg-[#F04444] ring-4 ring-[#F04444]/20" />}
                {s.kind === "past" && <span className="h-[9px] w-[9px] rounded-full bg-[#FBFAF9]/70" />}
              </span>
              <div>
                <p className="flex items-center gap-2 font-display text-base font-semibold leading-6">
                  <span className={s.kind === "goal" ? "text-[#F04444]" : undefined}>{s.year}</span>
                  {s.tag && (
                    <span className="rounded-full border border-[#FBFAF9]/20 px-2 text-xs font-medium uppercase leading-5 tracking-[0.12em] text-[#FBFAF9]/70">
                      {s.tag}
                    </span>
                  )}
                </p>
                <p className={cn("mt-0.5 leading-5", s.kind === "goal" ? "text-base font-semibold text-[#FBFAF9]" : "text-sm text-[#FBFAF9]/65")}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>About WePix</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
              Built in Tirupur by founders who learned marketing <span className="text-brand-text">the hard way.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              In 2016 Abdul started a kidswear brand and watched it struggle. He learned marketing by losing money on it. WePix exists so brand owners get the system he wished he'd had.
            </p>
            <div className="mt-8">
              <BookCall className="w-full sm:w-auto" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/about-team-photo.webp"
              alt="The WePix team in the Tirupur office"
              width={1024}
              height={892}
              fetchPriority="high"
              decoding="async"
              className="w-full rounded-3xl border border-border object-cover"
            />
          </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 border-t border-border md:mt-16 lg:grid-cols-4">
            {[
              { label: "Brands served", value: COMPANY_STATS.brandsServed },
              { label: "Ad spend managed", value: COMPANY_STATS.adSpendManaged },
              { label: "Head office", value: "Tirupur" },
              { label: "Since", value: "2016" },
            ].map((f, i) => (
              <div key={f.label} className={cn("py-5 pr-4", i % 2 === 1 && "border-l border-border pl-4 lg:pl-6", i >= 2 && "border-t border-border lg:border-t-0", i === 2 && "lg:border-l lg:pl-6")}>
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{f.label}</dt>
                <dd className="mt-1.5 font-display text-2xl font-semibold tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted-foreground">Numbers as of {COMPANY_STATS.asOf}.</p>
        </div>
      </section>

      {/* Mission (Abdul, 9 Nov 2026: "we are building a 1,000-crore business... how many zeros? Kinda manifestation";
          target "₹1,000 crore by 2035", signed by Abdul Navas and Santhosh Ravichandran).
          Written as a goal, not a claim (DESIGN.md 10.3.4). */}
      <section className={cn(SECTION, "border-y border-white/10 bg-[#110F0E] text-[#FBFAF9]")}>
        <div className="container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-20">
          <div>
          <Eyebrow className="text-[#958C83]">Our mission</Eyebrow>
          <h2 className={H2}>
            We're building a ₹1,000 crore company <span className="whitespace-nowrap text-[#F04444]">by 2035.</span>
          </h2>
          <p className="mt-8 whitespace-nowrap font-display text-[9vw] font-semibold leading-none tracking-tight sm:text-6xl lg:text-[4rem] xl:text-[5.25rem] 2xl:text-8xl">
            <span className="sr-only">Rupees ten thousand million, that is one thousand crore</span>
            <span aria-hidden="true">
              {"₹10,00,00,00,000".split("").map((ch, i) => (
                <span key={i} className={ch === "0" ? "text-[#F04444]" : undefined}>
                  {ch}
                </span>
              ))}
            </span>
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FBFAF9]/75 md:text-lg">
            How many zeros is 1,000 crore? <span className="font-semibold text-[#FBFAF9]">Ten.</span> We've written it here so we see it every day, and so you know how far we plan to go.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FBFAF9]/75 md:text-lg">
            Not with hype. By helping brand owners, factories and freshers grow, one honest system at a time.
          </p>
          {/* Signed like a pledge (Abdul, 9 Nov 2026). */}
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              { name: "Abdul Navas", role: "Founder", font: "font-signature" },
              { name: "Santhosh Ravichandran", role: "Co-founder and CFO", font: "font-signature2" },
            ].map((f) => (
              <div key={f.name}>
                {/* Signature-style name: a different font per founder (Abdul, 9 Nov 2026). Not a real signature. */}
                <p className={cn(f.font, "h-16 overflow-visible whitespace-nowrap pl-1 text-[2.75rem] leading-[1.4] text-[#FBFAF9]/90 md:text-5xl")} aria-hidden="true">
                  {f.name}
                </p>
                <div className="border-t border-[#FBFAF9]/30 pt-3">
                <p className="font-display text-lg font-semibold">{f.name}</p>
                <p className="text-sm text-[#FBFAF9]/60">{f.role}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#FBFAF9]/50">Written on 9 Nov 2026.</p>
          </div>
          <MissionLine />
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>The founders</Eyebrow>
            <h2 className={H2}>Two founders, one team in Tirupur</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:max-w-3xl">
            {founders.map((f) => (
              <Link key={f.name} to={f.to} className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/30">
                <img src={f.img} alt={f.name} width={80} height={80} loading="lazy" decoding="async" className="h-20 w-20 shrink-0 rounded-full object-cover" />
                <div>
                  <p className="font-display text-lg font-semibold leading-snug">{f.name}</p>
                  <p className="text-sm text-muted-foreground">{f.role}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold">
                    Read more <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/people" className="mt-6 inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold underline underline-offset-4">
            Meet the team <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Story */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Our story</Eyebrow>
            <h2 className={H2}>From one failed brand to {COMPANY_STATS.brandsServed} brands served</h2>
          </div>
          <div className="lg:col-span-7">
            <Timeline rows={story} />
          </div>
        </div>
      </section>

      {/* What WePix is today */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>WePix today</Eyebrow>
            <h2 className={H2}>What we do now</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {today.map((t) => (
              <Link key={t.name} to={t.to} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30">
                <h3 className="font-display text-lg font-semibold">{t.name}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{t.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                  See {t.name} <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className={H2}>Four things we don't compromise on</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="h-full rounded-2xl border border-border bg-card p-6">
                <v.icon className="text-brand-text" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{v.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Where we are</Eyebrow>
            <h2 className={H2}>Head office in Tirupur, co-working in Chennai and Bangalore</h2>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
            {[
              { city: "Tirupur", note: "Head office (HQ), Sheriff Colony" },
              { city: "Chennai", note: "Partnered co-working space, Casagrand Amberly, Navalur" },
              { city: "Bangalore", note: "Partnered co-working space, HSR Layout" },
            ].map((o) => (
              <li key={o.city} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-6">
                <MapPin className="mt-0.5 shrink-0 text-brand-text" size={20} aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-semibold">{o.city}</p>
                  <p className="text-[0.9375rem] text-muted-foreground">{o.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand title="Want this team on your brand?" accent="Let's talk." text="A 30-minute call. We look at your brand and tell you honestly which plan fits, if any." />
    </Layout>
  );
}
