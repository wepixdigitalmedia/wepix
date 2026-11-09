/**
 * The Andromeda era: audience targeting (before) vs content targeting (now).
 *
 * Shared block so Kickstarter, Home, Fashion overview and Scale say it the same way
 * (DESIGN.md 10.6, "content targeting"). Copy from vault Knowledge/Website/Page Copy - Kickstarter v5 draft.md.
 *
 * Claims (DESIGN.md 10.3): the only fact is Meta's own, with its source and date under the block.
 * "Targeting is dead" is NOT said: Abdul's own Andromeda reel calls that a myth.
 * Plain markup, no motion library, so it costs nothing on phones (DESIGN.md 14.1).
 */
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, Users, Clapperboard } from "lucide-react";
import { cn } from "@/lib/utils";

const SOURCES = [
  {
    label: 'Meta Engineering, "Meta Andromeda: Powering the Next Generation of Ads Retrieval", 28 Oct 2026',
    href: "https://engineering.fb.com/2026/10/28/ml-applications/meta-andromeda-next-gen-ads-retrieval-gpu-co-design/",
  },
  {
    label: 'Meta Engineering, "Meta Andromeda", 2 Dec 2024',
    href: "https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/",
  },
];

/** Meta's own numbers, from the 28 Oct 2026 post. Shown with the source underneath (DESIGN.md 10.3.2). */
const STATS = [
  { value: "1 billion+", label: "ads scored every second to pick the right ones for each person" },
  { value: "+2.4%", label: "conversions on Facebook since Andromeda, as reported by Meta" },
];

export function AndromedaEra({ className, closingLine }: { className?: string; closingLine?: ReactNode }) {
  return (
    <section className={cn("border-t border-border py-16 md:py-24 lg:py-32", className)} aria-labelledby="andromeda-era-heading">
      <div className="container">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">The Andromeda era</p>
          <h2
            id="andromeda-era-heading"
            className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-tight md:text-4xl"
          >
            Meta stopped asking who you want to reach. Now it reads what your ad says.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-5">
          {/* Before */}
          <div className="rounded-2xl border border-border bg-muted/50 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Before</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground">
                <Users size={18} aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold text-muted-foreground">Audience targeting</h3>
            </div>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
              You picked the age, city and interests. Meta showed your ad to that box of people. Agencies sold you audiences.
            </p>
          </div>

          <div className="flex items-center justify-center text-muted-foreground" aria-hidden="true">
            <ArrowDown className="md:hidden" size={20} />
            <ArrowRight className="hidden md:block" size={22} />
          </div>

          {/* Now */}
          <div className="relative overflow-hidden rounded-2xl border border-brand/40 bg-card p-6 md:p-8">
            <span className="absolute inset-x-0 top-0 h-1 bg-brand" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">Now</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                <Clapperboard size={18} aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold">Content targeting</h3>
            </div>
            <p className="mt-4 text-[0.9375rem] leading-relaxed">
              Meta's Andromeda system scores every eligible ad and picks the few most relevant to each person. It looks at your ad's
              content alongside who is scrolling. <span className="font-semibold">Your content is the targeting.</span>
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-8 md:gap-5">
          {STATS.map((st) => (
            <div key={st.value} className="rounded-2xl border border-border p-5 md:p-6">
              <dt className="sr-only">{st.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold tracking-tight md:text-4xl">{st.value}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{st.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 max-w-3xl font-display text-xl font-semibold leading-snug tracking-tight md:mt-14 md:text-2xl">
          20 versions of the same ad look like one ad to Meta.{" "}
          <span className="text-brand-text">Five different reasons to buy give Meta five ways to find your buyers.</span>
        </p>

        {closingLine && <p className="mt-4 max-w-3xl text-base leading-relaxed md:text-lg">{closingLine}</p>}

        <div className="mt-8 max-w-3xl space-y-2 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
          <p>
            Targeting isn't dead. Meta got smarter at choosing which ad to show, so your content has to do the work interests used to
            do.
          </p>
          <p>Sources:</p>
          <ul className="space-y-1">
            {SOURCES.map((src) => (
              <li key={src.href}>
                <a
                  href={src.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground md:min-h-0"
                >
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
