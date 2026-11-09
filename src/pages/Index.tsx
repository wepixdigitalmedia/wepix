/**
 * Home: /. v2, rebuilt 9 Nov 2026 to vault Knowledge/Website/Page Copy - Home v2 draft.md
 * (Abdul didn't like v1's look, words or order; v0 is in .audit/Index.before.tsx).
 *
 * Job of the page: a front door. Who we are in 5 seconds, pick your door, see proof, book a call.
 * Order: hero with a wall of real work, proof strip, results, three doors, AI Studio band,
 * what we do differently, the people, FAQ, closing.
 *
 * Kept from the old page (Abdul): the typewriter in the hero, same speeds, off for reduced motion,
 * only the headline ending re-renders (HeroTypewriter), and its height is reserved (CLS 0).
 * The first half of the headline never changes, so crawlers always read a real heading.
 *
 * Defaults used while Abdul's answers are pending (plan, Q1 to Q7): headline A; no team photos
 * until confirmed current; no testimonials on home; no dashboard screenshots; Santhosh as
 * "Co-founder" only; "Watch the masterclass" in the closing.
 *
 * Numbers come from src/content/offers.ts (COMPANY_STATS, CLIENT_RESULTS) and the programme content
 * files, so they match every other page (DESIGN.md 10.3.3). No outcome guarantees (10.3.1).
 */
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { HeroTypewriter } from "@/components/shared/HeroTypewriter";
import { VideoFacade, STRATEGY_PREVIEW, STRATEGY_VIDEO } from "@/components/shared/VideoFacade";
import { BAND, BookCall, ClosingBand, Eyebrow, FaqSection, H2, REVEAL, Reveal, SECTION } from "@/components/offer/OfferBlocks";
import { CLIENT_RESULTS, COMPANY_STATS } from "@/content/offers";
import { B2B } from "@/content/b2b";
import { works } from "@/pages/MyWorks";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { ArrowRight, Factory, GraduationCap, Play, Shirt, type LucideIcon } from "lucide-react";

const CountUp = lazy(() => import("@/components/reactbits/CountUp/CountUp"));

const AI_LABEL = "Made with WePix AI Studio";

// ---------------------------------------------------------------------------------------------
// Content

/** The three doors under the hero. */
const doors: { icon: LucideIcon; label: string; note: string; to: string }[] = [
  { icon: Shirt, label: "I run a fashion or jewellery brand", note: "Store, content, Meta ads", to: "/fashion" },
  { icon: Factory, label: "I run a factory or export business", note: "New B2B buyers", to: "/business" },
  { icon: GraduationCap, label: "I want to learn marketing", note: "Six months on real brands", to: "/academy" },
];

/** Proof strip. `count` is the number CountUp animates to on laptops; phones show `value` as is. */
const proof: { label: string; value: string; count?: { to: number; prefix?: string; suffix: string } }[] = [
  { label: "Brands served", value: COMPANY_STATS.brandsServed, count: { to: 100, suffix: "+" } },
  { label: "Stores built", value: COMPANY_STATS.storesBuilt, count: { to: 100, suffix: "+" } },
  { label: "Ad spend managed", value: COMPANY_STATS.adSpendManaged, count: { to: 10, prefix: "₹", suffix: "Cr+" } },
  { label: "In business since", value: "2016" },
];

/** Public live stores from Our Works (all 28 names approved for /my-works, 9 Nov 2026). */
const storeNames = works.slice(0, 10).map((w) => w.name);

const result = (brand: string) => CLIENT_RESULTS.find((c) => c.brand === brand)!;

/** Each door opens on the visitor's own problem, in their words (Kickstarter v5 voice). */
const paths: {
  icon: LucideIcon;
  who: string;
  problem: string;
  what: string;
  to: string;
  cta: string;
}[] = [
  {
    icon: Shirt,
    who: "Fashion and jewellery brands",
    problem: "Lakhs in stock. Orders coming one at a time on DMs. The last agency boosted a few posts and sent a PDF.",
    what: "We build your Shopify store, plan your content, edit your ad videos, run your Meta ads and send your numbers every morning.",
    to: "/fashion",
    cta: "Explore Fashion",
  },
  {
    icon: Factory,
    who: "Factories and exporters",
    problem: "New buyers still come only through old contacts and trade fairs.",
    what: "A B2B website, LinkedIn, AI content, safe cold email and lead ads that get buyers talking to your factory.",
    to: "/business",
    cta: "Explore B2B",
  },
  {
    icon: GraduationCap,
    who: "People who want to learn the work",
    problem: "Degree done. Every job asks for experience nobody will give you.",
    what: "Six months of AI + Marketing, AI + Design or AI + Development on real brand work at WePix, Tirupur.",
    to: "/academy",
    cta: "Explore the Academy",
  },
];

const aiVideos = [
  { id: "tharunis-01", title: "Bridal jewellery set on a model" },
  { id: "polo-tees", title: "Polo t-shirts on models" },
  { id: "acid-wash", title: "Acid wash denim on a model" },
];

const different: { title: string; text: string; link?: { to: string; label: string } }[] = [
  {
    title: "Content is the targeting now.",
    text: "Meta's Andromeda system reads what your ad says and picks who sees it. So we plan different reasons to buy, not 20 copies of one ad.",
    link: { to: "/fashion", label: "How the Andromeda era works" },
  },
  {
    title: "Your numbers, every morning.",
    text: "Spend, sales and cost per order on one screen before your day starts. No waiting for a monthly PDF.",
  },
  {
    title: "We test with our own money first.",
    text: "New ad ideas and AI tools run on our own brands before they touch yours.",
  },
  {
    title: "One team, one roof.",
    text: "Store, shoot, ads and AI content from the same team in Tirupur. Replies within 24 hours on working days.",
  },
];

const faqs = [
  {
    q: "Who do you work with?",
    a: "Clothing and jewellery brands selling online, factories and exporters looking for new buyers, and freshers who want to learn the work in our Academy.",
  },
  {
    q: "What does it cost?",
    a: `It depends on the path. The masterclass is ₹299, the Kickstarter starts at ₹3.5L + GST and the B2B Growth Program at ${B2B.price}. On the call we tell you which one fits, or if none does.`,
  },
  {
    q: "Do you guarantee results?",
    a: "No. Nobody honest can promise sales. What we do promise is our own work on time: on the Kickstarter, that's the On-Time Launch Promise.",
  },
  {
    q: "How do I start?",
    a: "Book a 30-minute call. We look at your brand or business and tell you the next step.",
  },
];

/**
 * Founders. Studio portraits from src/assets (640 px copies in public/home/). Abdul's line is from his
 * founder page (Tirupur, own money first); Santhosh's from his (profit first). Wording to be confirmed.
 */
const founders = [
  {
    name: "Abdul Navas",
    role: "Founder",
    img: "/home/founder-abdul-640.webp",
    to: "/abdul",
    quote:
      "I grew up in Tirupur watching good garments fail because nobody marketed them well. WePix is the team I wish those brands had. Every new idea runs on our own money before it touches yours.",
  },
  {
    name: "Santhosh Ravichandran",
    role: "Co-founder and CFO",
    img: "/home/founder-santhosh-640.webp",
    to: "/santhosh",
    quote:
      "Growth that quietly hurts the business isn't growth. We build every plan around profit first, so your numbers add up, not just your ad reports.",
  },
];

// ---------------------------------------------------------------------------------------------
// Small pieces

/** Label chip on a work-wall tile. */
function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="absolute bottom-2 left-2 right-2 rounded-lg bg-black/65 px-2.5 py-1 text-xs font-medium leading-tight text-white backdrop-blur-sm sm:bottom-3 sm:left-3 sm:right-auto">
      {children}
    </span>
  );
}

/**
 * A muted looping AI video. Laptops: loads and plays only while on screen, pauses when scrolled away.
 * Phones and reduced motion: the poster, and a tap plays the video in place.
 */
function LoopVideo({ id, title, src, className }: { id: string; title: string; src?: string; className?: string }) {
  const lite = useLiteMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [tapped, setTapped] = useState(false);
  const [visible, setVisible] = useState(false);
  const poster360 = `/ai-studio/posters/${id}-360.webp`;
  const video = src ?? `/ai-studio/videos/${id}.mp4`;

  useEffect(() => {
    if (lite) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [lite]);

  useEffect(() => {
    const el = ref.current;
    if (!el || lite) return;
    if (visible) el.play().catch(() => {});
    else el.pause();
  }, [visible, lite]);

  if (lite && !tapped) {
    return (
      <button type="button" onClick={() => setTapped(true)} className={cn("group relative block", className)} aria-label={`Play video: ${title}`}>
        <img src={poster360} alt="" width={360} height={640} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
            <Play size={18} className="ml-0.5" fill="currentColor" aria-hidden="true" />
          </span>
        </span>
      </button>
    );
  }

  return (
    <video
      ref={ref}
      src={lite || visible ? video : undefined}
      poster={poster360}
      autoPlay={lite}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`AI video: ${title}`}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

/** A result as a dark card on the work wall. */
function ResultTile({ brand, className }: { brand: string; className?: string }) {
  const r = result(brand);
  return (
    <div className={cn("flex flex-col justify-between rounded-2xl border border-transparent bg-[#110F0E] p-4 text-[#FBFAF9] dark:border-white/15 sm:p-5", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FBFAF9]/60">Result</p>
      <div>
        <p className="font-display text-sm font-semibold leading-snug sm:text-base">{r.brand}</p>
        <p className="mt-1 text-xs leading-snug text-[#FBFAF9]/60 sm:text-sm">From {r.before.charAt(0).toLowerCase() + r.before.slice(1)}</p>
        <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F04444] sm:text-4xl">{r.after}</p>
        <p className="text-xs leading-snug text-[#FBFAF9]/80 sm:text-sm">{r.note}</p>
      </div>
    </div>
  );
}

/** A store we built, screenshot on black. */
function StoreTile({ src, name, className }: { src: string; name: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-transparent bg-[#110F0E] dark:border-white/15", className)}>
      <img src={src} alt={`${name} store, built by WePix`} width={520} height={366} loading="lazy" decoding="async" className="h-full w-full object-contain" />
      <Chip>Store we built · {name}</Chip>
    </div>
  );
}

/**
 * The wall of real work beside the headline (the picture v1 was missing). Phones: a 2 x 2 grid
 * after the doors. Laptops: three staggered columns. Each column is `display: contents` on phones,
 * so its tiles join the 2-column grid directly.
 */
function WorkWall() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4" aria-label="Recent work">
      <div className="contents lg:flex lg:flex-col lg:gap-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black lg:aspect-[9/14]">
          <LoopVideo id="tharunis-earring" src="/ai-studio/videos/hero-loop.mp4" title="Gold and pearl earrings on a model" />
          <Chip>{AI_LABEL}</Chip>
        </div>
        <ResultTile brand="Le'moon Baby" className="aspect-[4/5] lg:aspect-auto lg:min-h-[11rem]" />
      </div>
      <div className="contents lg:flex lg:flex-col lg:gap-4 lg:pt-12">
        <StoreTile src="/home/store-03-520.webp" name="Velaura" className="aspect-[4/5] lg:aspect-[4/3]" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted lg:aspect-[3/4]">
          <img
            src="/ai-studio/images/after-saree-480.webp"
            alt="AI model photo: a woman in a green silk saree on a street"
            width={480}
            height={861}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
          <Chip>{AI_LABEL}</Chip>
        </div>
      </div>
      <div className="hidden lg:flex lg:flex-col lg:gap-4">
        <StoreTile src="/home/store-04-520.webp" name="Pearloze" className="aspect-[4/3]" />
        <ResultTile brand="Yazhili Collections" className="min-h-[11rem]" />
        <StoreTile src="/home/store-01-520.webp" name="Alankar Chennai" className="aspect-[4/3]" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Page

export default function Index() {
  // Phones and reduced motion: everything is on screen at once, no reveal or count-up.
  const lite = useLiteMotion();

  return (
    <Layout>
      {/* 1. Hero. The typewriter is the one hero effect (DESIGN.md 9). */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_100%_0%,hsl(var(--brand)/0.08),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container pb-12 pt-8 md:pb-20 md:pt-14 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                WePix · Tirupur · since 2016
              </p>
              <h1 className="font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.25rem] xl:text-[4rem] 2xl:text-[4.25rem]">
                <span className="block">The growth team for</span>
                <HeroTypewriter
                  className="text-brand-text"
                  srText="fashion brands, jewellery brands, factories and exporters."
                />
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                We build your store, plan your content, run your Meta ads and send you the numbers every morning. One team, in Tirupur since 2016.
              </p>
              <div className="mt-7">
                <BookCall className="w-full sm:w-auto" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">30 minutes. We tell you honestly which plan fits, or if none does.</p>

              {/* Three doors */}
              <nav aria-label="Where to start" className="mt-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Start here</p>
                <ul className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {doors.map((d) => (
                    <li key={d.to}>
                      <Link
                        to={d.to}
                        className="group flex h-full min-h-[4rem] items-center gap-3 rounded-2xl border border-border bg-card p-3.5 transition-colors hover:border-foreground/30 xl:flex-col xl:items-start"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                          <d.icon size={18} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.9375rem] font-semibold leading-snug">{d.label}</span>
                          <span className="block text-sm leading-snug text-muted-foreground">{d.note}</span>
                        </span>
                        <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-0.5 xl:hidden" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="lg:col-span-6">
              <WorkWall />
            </div>
          </div>

          {/* 2. Proof strip */}
          <div className="mt-14 border-t border-border pt-2 md:mt-20">
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {proof.map((f, i) => (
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
                  <dd className="mt-1.5 font-display text-3xl font-semibold tabular-nums tracking-tight md:text-5xl">
                    {f.count && !lite ? (
                      <Suspense fallback={f.value}>
                        <span className="sr-only">{f.value}</span>
                        <span aria-hidden="true">
                          {f.count.prefix}
                          <CountUp to={f.count.to} duration={1.2} />
                          {f.count.suffix}
                        </span>
                      </Suspense>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-1 text-xs text-muted-foreground">Numbers as of {COMPANY_STATS.asOf}.</p>
            <p className="mt-6 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Stores we've built include </span>
              {storeNames.join(" · ")}{" "}
              <Link to="/my-works" className="whitespace-nowrap font-semibold text-foreground underline underline-offset-4">
                and {COMPANY_STATS.storesBuilt} more
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 3. Results */}
      <section className={cn(SECTION, BAND)}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow className="text-[#958C83]">Results</Eyebrow>
            <h2 className={H2}>Where our brands started, and where they are now.</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {CLIENT_RESULTS.map((c) => (
              <div key={c.brand} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:p-6">
                <p className="font-display text-base font-semibold leading-snug md:text-lg">{c.brand}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FBFAF9]/55">Started at</p>
                <p className="mt-1 text-sm leading-snug text-[#FBFAF9]/85 md:text-[0.9375rem]">{c.before}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FBFAF9]/55">Now</p>
                <p className="mt-1 font-display text-[2rem] font-semibold leading-none tracking-tight text-[#F04444] md:text-5xl">{c.after}</p>
                <p className="mt-1 text-sm leading-snug text-[#FBFAF9]/80">{c.note}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-[#FBFAF9]/60">
              Monthly sales as reported by each brand. Every brand is different: these are real results, not a promise of yours.
            </p>
            <Link
              to="/fashion/case-studies"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 text-[0.9375rem] font-medium transition-colors hover:bg-white/10"
            >
              See the case studies <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Pick your door */}
      <section className={cn(SECTION, "bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Pick your door</Eyebrow>
            <h2 className={H2}>Three kinds of people walk into WePix.</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
            {paths.map((p) => (
              <div
                key={p.to}
                className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-8"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-brand" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-text">
                    <p.icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug">{p.who}</h3>
                </div>
                <p className="mt-6 font-display text-xl font-medium leading-snug tracking-tight md:text-[1.375rem]">
                  <span className="mr-1 font-display text-3xl leading-none text-brand-text" aria-hidden="true">
                    &ldquo;
                  </span>
                  {p.problem}
                </p>
                <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.what}</p>
                <Link
                  to={p.to}
                  className="group mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-foreground/20 px-6 text-[0.9375rem] font-medium transition-colors hover:border-brand hover:text-brand-text"
                >
                  {p.cta} <ArrowRight size={16} className="text-brand-text transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. AI Studio band */}
      <section className={cn(SECTION, BAND)}>
        <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow className="text-[#958C83]">WePix AI Studio</Eyebrow>
            <h2 className={H2}>Ad videos and model photos, without a shoot.</h2>
            <p className="mt-4 text-base leading-relaxed text-[#FBFAF9]/75 md:text-lg">
              Send us your product. We send back AI model photos from ₹10,000 for 100 images, and AI ad videos from ₹50,000 for 10.
            </p>
            <Link
              to="/ai-studio"
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 text-[0.9375rem] font-medium transition-colors hover:bg-white/10"
            >
              See AI Studio <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:col-span-7">
            {aiVideos.map((v, i) => (
              <figure key={v.id} className={cn(i === 1 && "lg:mt-10")}>
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <LoopVideo id={v.id} title={v.title} className="absolute inset-0 h-full w-full" />
                </div>
                <figcaption className="mt-2 text-xs leading-snug text-[#FBFAF9]/60">{AI_LABEL}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. What we do differently */}
      <section className={SECTION}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className={H2}>What we do differently.</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6">
            {different.map((d, i) => (
              <div key={d.title} className="flex h-full flex-col rounded-3xl border border-border bg-card p-5 md:p-8">
                <p className="font-display text-sm font-semibold tabular-nums text-brand-text">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug md:text-2xl">{d.title}</h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">{d.text}</p>
                {d.link && (
                  <Link to={d.link.to} className="mt-5 inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold underline underline-offset-4">
                    {d.link.label} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7. The founders: real portraits and a line from each (Abdul, 9 Nov 2026) */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>The founders</Eyebrow>
            <h2 className={H2}>The people behind WePix.</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {founders.map((f) => (
              <figure key={f.name} className="flex h-full gap-4 rounded-3xl border border-border bg-card p-4 sm:gap-6 sm:p-6">
                {/* Compact card: photo beside the quote (Abdul, 9 Nov 2026: the section was too big). */}
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-white sm:h-auto sm:w-32 lg:w-40">
                  <img
                    src={f.img}
                    alt={`${f.name}, ${f.role} of WePix`}
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.35] object-cover object-[50%_18%] [transform-origin:50%_22%]"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <blockquote className="flex-1 font-display text-base font-medium leading-snug tracking-tight md:text-lg">
                    <span className="mr-1 text-2xl leading-none text-brand-text" aria-hidden="true">
                      &ldquo;
                    </span>
                    {f.quote}
                  </blockquote>
                  <figcaption className="mt-4 border-t border-border pt-2">
                    <Link to={f.to} className="inline-flex min-h-11 items-center gap-1 font-display text-base font-semibold underline-offset-4 hover:underline">
                      {f.name} <ArrowRight size={14} className="text-brand-text" aria-hidden="true" />
                    </Link>
                    <span className="block text-sm text-muted-foreground">{f.role}</span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </Reveal>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 md:mt-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-border bg-black">
                <VideoFacade {...STRATEGY_VIDEO} preview={STRATEGY_PREVIEW} title="How WePix grows brands, with Abdul" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-semibold leading-snug md:text-2xl">How WePix grows brands, with Abdul.</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">How we plan, launch and grow a brand. Tap to play.</p>
              <div className="mt-4 flex flex-wrap gap-x-6">
                <Link to="/people" className="inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold underline underline-offset-4">
                  Meet the team <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/about" className="inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold underline underline-offset-4">
                  Read our story <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <FaqSection faqs={faqs} heading="Questions people ask us first." />

      {/* 9. Closing */}
      <ClosingBand
        title="Tell us about your"
        accent="brand."
        text="In 30 minutes we'll tell you honestly what to do next, even if it isn't working with us."
      >
        <p className="mt-6 text-sm text-[#FBFAF9]/70">
          Not ready for a call?{" "}
          <Link to="/fashion/masterclass" className="inline-flex min-h-11 items-center font-semibold text-[#FBFAF9] underline underline-offset-4">
            Watch the masterclass, ₹299
          </Link>
        </p>
      </ClosingBand>
    </Layout>
  );
}
