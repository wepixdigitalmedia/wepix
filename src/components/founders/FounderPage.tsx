/**
 * One template for both founder pages, /abdul and /santhosh (rebuilt 9 Nov 2026 on Abdul's ask:
 * "how we can improve" the two founder stories). Same blocks as the rest of the site (DESIGN.md):
 * hero with a real portrait, quick facts, the story as a timeline, what they do at WePix, an optional
 * video, a signed note, the other founder, and the closing band. One red button per screen.
 * Facts only: every line is from Abdul (9 Nov 2026) or the About page story.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { BookCall, ClosingBand, Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { Timeline } from "@/components/academy/AcademyBlocks";
import { cn } from "@/lib/utils";

export type FounderPageProps = {
  eyebrow: string;
  name: string;
  role: string;
  portrait: string;
  lead: ReactNode;
  facts: { label: string; value: string }[];
  storyHeading: string;
  storyIntro: string;
  story: { when: string; what: string }[];
  focusHeading: string;
  focus: { icon: LucideIcon; title: string; text: string }[];
  video?: { heading: string; text: string; player: ReactNode };
  quote: string;
  /** Tailwind font class for the signature-style name (not a real signature). */
  signatureFont: string;
  other: { name: string; role: string; to: string; img: string; line: string };
};

export function FounderPage(p: FounderPageProps) {
  const firstName = p.name.split(" ")[0];
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-10 md:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow>{p.eyebrow}</Eyebrow>
              <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{p.name}</h1>
              <p className="mt-3 font-display text-lg font-semibold text-brand-text md:text-xl">{p.role}</p>
              <div className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{p.lead}</div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <BookCall className="w-full sm:w-auto" />
                <Link to="/about" className="inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold underline underline-offset-4">
                  Read the WePix story <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-white lg:max-w-none">
                <img src={p.portrait} alt={`${p.name}, ${p.role}`} width={640} height={800} decoding="async" fetchPriority="high" className="h-full w-full object-cover object-top" />
              </div>
            </div>
          </div>

          {/* Quick facts */}
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:mt-16 md:grid-cols-4">
            {p.facts.map((f) => (
              <div key={f.label} className="bg-card p-4 md:p-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{f.label}</dt>
                <dd className="mt-2 font-display text-base font-semibold leading-snug md:text-lg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Story */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow>The story</Eyebrow>
            <h2 className={H2}>{p.storyHeading}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{p.storyIntro}</p>
          </div>
          <div className="lg:col-span-7">
            <Timeline rows={p.story} />
          </div>
        </div>
      </section>

      {/* What they do */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>At WePix today</Eyebrow>
            <h2 className={H2}>{p.focusHeading}</h2>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {p.focus.map((f) => (
              <li key={f.title} className="rounded-2xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand-text">
                  <f.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Video, only when there is a real one */}
      {p.video && (
        <section className={cn(SECTION, "border-t border-border")}>
          <div className="container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-border bg-black">{p.video.player}</div>
            </div>
            <div className="lg:col-span-5">
              <Eyebrow>Watch</Eyebrow>
              <h2 className={H2}>{p.video.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{p.video.text}</p>
            </div>
          </div>
        </section>
      )}

      {/* Signed note, in the same style as the mission on About */}
      <section className={cn(SECTION, "border-y border-white/10 bg-[#110F0E] text-[#FBFAF9]")}>
        <div className="container max-w-4xl">
          <Eyebrow className="text-[#958C83]">In {firstName}'s words</Eyebrow>
          <blockquote className="font-display text-2xl font-semibold leading-snug tracking-tight md:text-4xl">
            <span className="mr-1 text-[#F04444]" aria-hidden="true">&ldquo;</span>
            {p.quote}
          </blockquote>
          <div className="mt-10 max-w-xs">
            <p className={cn(p.signatureFont, "h-16 overflow-visible whitespace-nowrap pl-1 text-[2.75rem] leading-[1.4] text-[#FBFAF9]/90 md:text-5xl")} aria-hidden="true">
              {p.name}
            </p>
            <div className="border-t border-[#FBFAF9]/30 pt-3">
              <p className="font-display text-lg font-semibold">{p.name}</p>
              <p className="text-sm text-[#FBFAF9]/60">{p.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* The other founder */}
      <section className={cn(SECTION, "pb-0 md:pb-0 lg:pb-0")}>
        <div className="container">
          <Eyebrow>The other founder</Eyebrow>
          <Link
            to={p.other.to}
            className="group mt-4 flex items-center gap-4 rounded-3xl border border-border bg-card p-4 transition-colors hover:border-foreground/30 sm:gap-6 sm:p-6 lg:max-w-3xl"
          >
            <img src={p.other.img} alt="" width={640} height={640} loading="lazy" decoding="async" className="h-20 w-20 shrink-0 rounded-2xl bg-white object-cover object-top sm:h-24 sm:w-24" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-semibold leading-snug">{p.other.name}</p>
              <p className="text-sm text-muted-foreground">{p.other.role}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed">{p.other.line}</p>
            </div>
            <ArrowRight size={20} className="shrink-0 text-brand-text transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ClosingBand title="Want this team on your brand?" accent="Let's talk." text="A 30-minute call. We look at your brand and tell you honestly which plan fits, if any." />
    </Layout>
  );
}
