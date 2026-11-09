/**
 * One WePix AI Academy track page, used for all three tracks:
 * /academy/ai-marketing, /academy/ai-design (Design and Video Editing), /academy/ai-development.
 * /academy/ai-video-editing redirects to /academy/ai-design (tracks merged 9 Nov 2026).
 * Track content lives in src/content/academy.ts. Replaces AICourseDetailTemplate (stock photo, no real terms),
 * now in .audit/academy-AICourseDetailTemplate.retired.tsx.
 */
import { Layout } from "@/components/layout/Layout";
import { Card, ClosingBand, Eyebrow, FaqSection, H2, OfferHero, REVEAL, Reveal, SECTION, type Fact } from "@/components/offer/OfferBlocks";
import { ApplyButton, ProgrammeSection, ScholarshipSection, SecureSeatSection, SelectionSection, TRACK_ICONS, TrackCards } from "@/components/academy/AcademyBlocks";
import { ACADEMY, ACADEMY_FAQS, TRACKS, type TrackSlug } from "@/content/academy";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { Check, ClipboardList, Wrench, Briefcase } from "lucide-react";

export default function AcademyTrack({ slug }: { slug: TrackSlug }) {
  const lite = useLiteMotion();
  const track = TRACKS.find((t) => t.slug === slug) ?? TRACKS[0];
  const Icon = TRACK_ICONS[track.slug];

  const facts: Fact[] = [
    { label: "Length", value: `${ACADEMY.months} months` },
    { label: "Seats", value: `${ACADEMY.seatsPerTrack} this intake` },
    { label: "First intake", value: ACADEMY.firstIntake },
    { label: "After the course", value: `A role at WePix from ${ACADEMY.salaryFrom} a month*` },
  ];

  const outcomesCard = (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
          <Icon size={18} aria-hidden="true" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">After six months, you can</p>
      </div>
      <ul className="mt-5 space-y-3">
        {track.outcomes.map((o) => (
          <li key={o} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <Check size={14} strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span className="text-[0.9375rem] font-medium leading-snug">{o}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-border pt-5">
        <p className="font-display text-2xl font-semibold tracking-tight">{ACADEMY.fee}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {ACADEMY.feeTotal} in all. {ACADEMY.emiLine}
        </p>
      </div>
    </div>
  );

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag={`WePix AI Academy · ${track.name}`}
        headline={track.headline}
        accent={track.accent}
        dream={track.dream}
        lead={`A stipend from month 3, then a full-time role at WePix from ${ACADEMY.salaryFrom} a month* when you clear the final review.`}
        secondary={{ href: "#six-months", label: "See the six months" }}
        underButtons={
          <p>
            {ACADEMY.feeLine} *For students who clear the month-6 review. Pay depends on skills.
          </p>
        }
        facts={facts}
        aside={outcomesCard}
        primary={<ApplyButton track={track.slug} className="w-full sm:w-auto" />}
      />

      {/* The real work, the tools, the roles */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>What you'll actually do</Eyebrow>
            <h2 className={H2}>Real work from week 3, with a senior checking every piece</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            <Card className="h-full">
              <div className="p-6">
                <ClipboardList className="text-brand-text" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold">The real work</h3>
                <ul className="mt-3 space-y-2">
                  {track.realWork.map((w) => (
                    <li key={w} className="flex items-start gap-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
            <Card className="h-full">
              <div className="p-6">
                <Wrench className="text-brand-text" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold">The tools</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {track.tools.map((t) => (
                    <li key={t} className="rounded-full bg-muted px-3 py-1.5 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
                {track.laptop && (
                  <div className="mt-4 border-t border-border pt-4 text-sm leading-relaxed">
                    <p>
                      <span className="font-semibold">You need: </span>
                      {track.laptop} Mandatory from day one.
                    </p>
                    <p className="mt-2 text-muted-foreground">{ACADEMY.laptopEmiLine}</p>
                  </div>
                )}
              </div>
            </Card>
            <Card className="h-full">
              <div className="p-6">
                <Briefcase className="text-brand-text" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold">Where it leads</h3>
                <ul className="mt-3 space-y-2">
                  {track.roles.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed">{ACADEMY.jobLine}</p>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      <ProgrammeSection rows={track.months} heading={`${track.name}, month by month`} />

      {/* The test task for this track */}
      <section className={cn(SECTION, "border-t border-border bg-[#110F0E] text-[#FBFAF9]")}>
        <div className="container max-w-3xl">
          <Eyebrow className="text-[#958C83]">Your test task</Eyebrow>
          <h2 className={H2}>This is what you'll do to get in</h2>
          <p className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-base leading-relaxed text-[#FBFAF9]/90 md:p-8 md:text-lg">{track.testTask}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#FBFAF9]/70">
            We care more about how you think and how you finish than about polish. Your {ACADEMY.feeLine.charAt(0).toLowerCase() + ACADEMY.feeLine.slice(1)}
          </p>
        </div>
      </section>

      <SelectionSection track={track.slug} />

      <SecureSeatSection track={track.slug} />

      <ScholarshipSection track={track.slug} />

      {/* Other tracks */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Other tracks</Eyebrow>
            <h2 className={H2}>Not sure this is your track?</h2>
          </div>
          <TrackCards lite={lite} exclude={track.slug} />
        </div>
      </section>

      <FaqSection faqs={ACADEMY_FAQS} heading="Questions students ask us" />

      <ClosingBand
        title="Finish the course."
        accent={`Start earning ${ACADEMY.salaryFrom}+.`}
        text={`A full-time role at WePix itself when you clear the month-6 review, depending on your skills. ${ACADEMY.seatsPerTrack} seats in ${track.name}.`}
        cta={<ApplyButton track={track.slug} className="w-full sm:w-auto" />}
      />
    </Layout>
  );
}
