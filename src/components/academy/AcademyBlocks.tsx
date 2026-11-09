/**
 * Shared blocks for the WePix AI Academy pages (/academy, the track pages, /academy/apply).
 * Built on the offer blocks so the Academy looks like the rest of the refreshed site.
 * Plan: vault Knowledge/Website/Page Copy - Academy.md.
 */
import { Link } from "react-router-dom";
import { ArrowRight, Check, Code2, Megaphone, Palette, type LucideIcon } from "lucide-react";
import { Card, Eyebrow, H2, REVEAL, Reveal, SECTION } from "@/components/offer/OfferBlocks";
import { ACADEMY, APPLICATION_FEE, PROGRAMME_STEPS, SELECTION_STEPS, TRACKS, type Track, type TrackSlug } from "@/content/academy";
import { cn } from "@/lib/utils";

export const TRACK_ICONS: Record<TrackSlug, LucideIcon> = {
  "ai-marketing": Megaphone,
  "ai-design": Palette,
  "ai-development": Code2,
};

/** The one red button on Academy screens. "Apply for a seat" since the fee change (9 Nov 2026). No motion. */
export function ApplyButton({ track, className, label = "Apply for a seat" }: { track?: TrackSlug; className?: string; label?: string }) {
  return (
    <Link
      to={track ? `/academy/apply?track=${track}` : "/academy/apply"}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-[0.9375rem] font-medium text-brand-foreground transition-colors hover:bg-brand-deep",
        className,
      )}
    >
      {label} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

/** Hero card: what the programme includes, and the fee. */
export function ProgrammeCard() {
  const items = ["Six months of hands-on training", "Real brand work, reviewed by a senior", "AI tools and software seats", "A stipend from month 3", "Certificate when you finish", "A role at WePix from ₹25,000 a month if you clear the final review"];
  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">The programme includes</p>
      <ul className="mt-4 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <Check size={14} strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span className="text-[0.9375rem] font-medium leading-snug">{t}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-border pt-5">
        <p className="font-display text-3xl font-semibold tracking-tight">{ACADEMY.fee}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {ACADEMY.feeTotal} in all. {ACADEMY.emiLine}
        </p>
      </div>
    </div>
  );
}

/** Four track cards linking to the track pages. `exclude` hides the current track on a track page. */
export function TrackCards({ lite, exclude }: { lite: boolean; exclude?: TrackSlug }) {
  const tracks = TRACKS.filter((t) => t.slug !== exclude);
  return (
    <Reveal lite={lite} {...REVEAL} className={cn("mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6", tracks.length === 4 && "lg:grid-cols-4", tracks.length === 3 && "lg:grid-cols-3")}>
      {tracks.map((t) => {
        const Icon = TRACK_ICONS[t.slug];
        return (
          <Link
            key={t.slug}
            to={`/academy/${t.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
              <Icon size={18} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{t.name}</h3>
            <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{t.card}</p>
            <p className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">{ACADEMY.seatsPerTrack} seats · {ACADEMY.months} months</span>
              <span className="inline-flex items-center gap-1 font-medium">
                See the track <ArrowRight size={14} aria-hidden="true" />
              </span>
            </p>
          </Link>
        );
      })}
    </Reveal>
  );
}

/** A vertical timeline (six months). Plain list on every screen, so nothing hides on phones. */
export function Timeline({ rows }: { rows: { when: string; what: string }[] }) {
  return (
    <ol className="mt-10 border-l border-border pl-6 md:pl-8">
      {rows.map((r, i) => (
        <li key={r.when} className={cn("relative", i < rows.length - 1 && "pb-8")}>
          <span
            className={cn("absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-background md:-left-[39px]", i === rows.length - 1 ? "bg-brand" : "bg-foreground")}
            aria-hidden="true"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{r.when}</p>
          <p className="mt-1.5 max-w-2xl text-[0.9375rem] leading-relaxed">{r.what}</p>
        </li>
      ))}
    </ol>
  );
}

export function ProgrammeSection({ id = "six-months", rows = PROGRAMME_STEPS, heading = "Six months, step by step" }: { id?: string; rows?: { when: string; what: string }[]; heading?: string }) {
  return (
    <section id={id} className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
      <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>How the six months work</Eyebrow>
          <h2 className={H2}>{heading}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {ACADEMY.where}, like the rest of the team. Lessons, real work and reviews every week. Nothing you make goes to a brand until a senior has checked it.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{ACADEMY.stipendLine}</p>
        </div>
        <div className="lg:col-span-7">
          <Timeline rows={rows} />
        </div>
      </div>
    </section>
  );
}

/** How selection works: four steps, then the apply button. */
export function SelectionSection({ track }: { track?: TrackSlug }) {
  return (
    <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow>How selection works</Eyebrow>
          <h2 className={H2}>Four steps. Your work counts more than your marks.</h2>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {SELECTION_STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
              <span
                className={cn("flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-semibold", i === 0 ? "bg-brand text-brand-foreground" : "border border-border bg-background")}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
        {/* The apply button sits in the "Secure your seat" cards right below. `track` kept for callers. */}
        <p className="mt-8 text-sm text-muted-foreground" data-track={track}>
          {ACADEMY.seatsPerTrack} seats per track. First intake: {ACADEMY.firstIntakeInline}.
        </p>
      </div>
    </section>
  );
}

/**
 * "Secure your seat": two numbered cards on a dark band (layout Abdul asked for on 9 Nov 2026, after
 * paveacademy.in). Our real terms only: Pave's "Guaranteed Placement" line is left out on purpose.
 */
export function SecureSeatSection({ track }: { track?: TrackSlug }) {
  const step1 = ["Submit your test task: 100% refund", "Selected or not: the same refund", "Skip the test task: no refund"];
  const step2 = ["A stipend from month 3", "A role at WePix from ₹25,000 a month if you clear the month-6 review", "Six months, Monday to Saturday, in our Tirupur office", "No other programme fees"];
  const Item = ({ text }: { text: string }) => (
    <li className="flex items-start gap-3 text-[0.9375rem] leading-snug">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FBFAF9] text-[#110F0E]">
        <Check size={12} strokeWidth={3} aria-hidden="true" />
      </span>
      <span>{text}</span>
    </li>
  );
  const Head = ({ n, title, sub }: { n: string; title: string; sub: string }) => (
    <div className="flex items-center gap-4 border-b border-white/10 pb-6">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand font-display text-lg font-semibold text-brand-foreground">{n}</span>
      <div>
        <h3 className="font-display text-lg font-semibold leading-snug">{title}</h3>
        <p className="mt-1 text-sm text-[#FBFAF9]/70">{sub}</p>
      </div>
    </div>
  );
  return (
    <section id="secure-your-seat" className={cn(SECTION, "scroll-mt-28 border-y border-white/10 bg-[#110F0E] text-[#FBFAF9]")}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow className="text-[#958C83]">Fees</Eyebrow>
          <h2 className={H2}>Secure your seat in two steps</h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-[#D82020]/60 bg-white/[0.03] p-6 md:p-8">
            <Head n="01" title="Apply today" sub="Fill the form carefully." />
            <p className="mt-6 text-sm text-[#FBFAF9]/70">Application fee</p>
            <p className="mt-1 font-display text-5xl font-semibold tracking-tight text-[#F04444]">{APPLICATION_FEE.amount}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {step1.map((t) => (
                <Item key={t} text={t} />
              ))}
            </ul>
            <p className="mt-6 text-sm text-[#FBFAF9]/60">First intake starts {ACADEMY.firstIntakeInline}.</p>
            <ApplyButton track={track} className="mt-5 w-full" />
          </div>
          <div className="flex flex-col rounded-2xl border border-[#D82020]/60 bg-white/[0.03] p-6 md:p-8">
            <Head n="02" title="Confirm your enrolment" sub="Unlocked after your selection interview." />
            <p className="mt-6 text-sm text-[#FBFAF9]/70">Full programme fee</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-5xl font-semibold tracking-tight text-[#F04444]">{ACADEMY.feeTotal}</span>
              <span className="text-[0.9375rem] font-medium">EMI available</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {step2.map((t) => (
                <Item key={t} text={t} />
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-[#FBFAF9]/60">
              {ACADEMY.fee}. {ACADEMY.emiLine} Design and Video Editing: your own gaming laptop, EMI available.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Scholarships for exceptional applicants (Abdul, 9 Nov 2026: "should be exceptionally shown", after
 * paveacademy.in). Earned through the test, never handed out: no separate form, no count promised.
 */
export function ScholarshipSection({ track }: { track?: TrackSlug }) {
  const points = [
    { title: "Top the test task", text: "Your 48-hour task is scored on one scorecard, the same for everyone." },
    { title: "Stand out in the interview", text: "We look for hunger, clear thinking and work you'd be proud to show a client." },
    { title: "Earn a full scholarship", text: "The full programme fee is waived. Same six months, same work, same full-time offer on merit." },
  ];
  return (
    <section id="scholarships" className={cn(SECTION, "scroll-mt-28 border-b border-border")}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow>Scholarships</Eyebrow>
          <h2 className={H2}>
            Scholarships for{" "}
            <span className="text-brand-text underline decoration-brand decoration-2 underline-offset-[8px]">exceptional applicants</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            We don't want money to stop real talent. Applicants who top the test task and interview get a{" "}
            <span className="font-semibold text-foreground">full scholarship</span> on the programme fee. It isn't for everyone: you earn it with your work.
          </p>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {points.map((p, i) => (
            <li key={p.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="font-display text-sm font-semibold text-brand-text">0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <ApplyButton track={track} label="Apply for a scholarship" className="w-full sm:w-auto" />
          <p className="text-sm leading-relaxed text-muted-foreground">No separate form: your test task is your application. The number depends on the batch.</p>
        </div>
      </div>
    </section>
  );
}

/** Honest comparison (idea from paveacademy.in). No made-up numbers. */
export function ComparisonSection() {
  const rows = [
    { label: "What you pay", online: "Course fee", college: "College fees", us: `${ACADEMY.fee}, EMI available` },
    { label: "Real brand work", online: "No", college: "Rarely", us: "Every week, reviewed by a senior" },
    { label: "Tools", online: "Whatever is free", college: "Often older software", us: "The AI tools our team uses every day" },
    { label: "Feedback", online: "Comments, if any", college: "Exams", us: "Weekly reviews and a monthly check" },
    { label: "Money while you learn", online: "No", college: "No", us: "A stipend from month 3" },
    { label: "After it ends", online: "Certificate", college: "Certificate", us: "Certificate, and a role at WePix from ₹25,000 a month if you clear the final review" },
  ];
  return (
    <section className={cn(SECTION, "border-t border-border")}>
      <div className="container">
        <div className="max-w-2xl">
          <Eyebrow>Compare</Eyebrow>
          <h2 className={H2}>How this is different from a course or a diploma</h2>
        </div>
        {/* Phones: one card per row. Tablets and up: a real table. */}
        <div className="mt-10 space-y-3 md:hidden">
          {rows.map((r) => (
            <Card key={r.label}>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{r.label}</p>
                <p className="mt-2 text-[0.9375rem] font-medium leading-snug">
                  <span className="text-brand-text">WePix AI Academy: </span>
                  {r.us}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Online course: {r.online}. College: {r.college}.
                </p>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-border md:block">
          <table className="w-full text-left text-[0.9375rem]">
            <thead className="bg-muted/60">
              <tr>
                <th scope="col" className="w-1/5 p-4 font-medium text-muted-foreground"><span className="sr-only">Compare</span></th>
                <th scope="col" className="w-1/5 p-4 font-medium">Online course</th>
                <th scope="col" className="w-1/5 p-4 font-medium">College diploma</th>
                <th scope="col" className="p-4 font-semibold">WePix AI Academy</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-border">
                  <th scope="row" className="p-4 font-medium">{r.label}</th>
                  <td className="p-4 text-muted-foreground">{r.online}</td>
                  <td className="p-4 text-muted-foreground">{r.college}</td>
                  <td className="p-4 font-medium">{r.us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** For brand owners who landed on the Academy: the do-it-yourself course and the masterclass. */
export function BrandOwnerBand() {
  return (
    <section className="border-t border-border py-12 md:py-16">
      <div className="container">
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <Eyebrow>For brand owners</Eyebrow>
            <h2 className="font-display text-xl font-semibold leading-snug md:text-2xl">Want to start your own fashion brand instead?</h2>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
              The Kickstart Course is our do-it-yourself path: the full playbook, at your own pace. Or start with the 3-hour Fashion Masterclass.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <Link to="/fashion/kickstart-course" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90">
              See the Kickstart Course <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/fashion/masterclass" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted">
              Fashion Masterclass
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export type { Track };
