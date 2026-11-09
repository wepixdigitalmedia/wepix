/**
 * WePix AI Academy overview: /academy
 *
 * Rebuilt 9 Nov 2026 (old page in .audit/academy-Academy.before.tsx). Plan and Abdul's answers:
 * vault Knowledge/Website/Page Copy - Academy.md. A paid work-and-learn programme for freshers (₹1L + GST, EMI;
 * full scholarships only for top scorers, in small print),
 * three tracks (Design and Video Editing merged into one, Abdul 9 Nov 2026), 5 seats each. Not for clients: brand owners get one band pointing to the Kickstart Course.
 *
 * Honesty: no guaranteed job or salary, seat counts are the real intake, the ₹1L figure is shown as
 * what a seat costs us (Abdul confirmed), never as a price tag.
 */
import { Layout } from "@/components/layout/Layout";
import { AudienceSection, ClosingBand, Eyebrow, FaqSection, H2, OfferHero, ProblemBlock, SECTION, type Audience, type Fact } from "@/components/offer/OfferBlocks";
import { ApplyButton, BrandOwnerBand, ComparisonSection, ProgrammeCard, ProgrammeSection, ScholarshipSection, SecureSeatSection, SelectionSection, TrackCards } from "@/components/academy/AcademyBlocks";
import { ACADEMY, ACADEMY_FAQS } from "@/content/academy";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { GraduationCap, Laptop, MessageSquareText } from "lucide-react";

const facts: Fact[] = [
  { label: "Length", value: `${ACADEMY.months} months` },
  { label: "First intake", value: ACADEMY.firstIntake },
  { label: "Fee", value: `${ACADEMY.fee}, EMI available` },
  { label: "After the course", value: `A role at WePix from ${ACADEMY.salaryFrom} a month*` },
];

const audiences: Audience[] = [
  { icon: GraduationCap, title: "Freshers", text: "Just finished college, or under a year of work. You want a real start in marketing, design, development or editing." },
  { icon: MessageSquareText, title: "Clear communicators", text: "You read, write and speak clear English, and you aren't shy to ask when you're stuck." },
  { icon: Laptop, title: "Ready to show up", text: "You can be in our Tirupur office Monday to Saturday for six months, and you treat it like a job." },
];

const notFor = [
  "You only want a certificate for your CV and plan to move on.",
  "You can't come to the Tirupur office every working day.",
  "You want a course you can watch whenever you feel like it.",
  "You're applying for Design and Video Editing without a gaming laptop, and don't want one on EMI.",
  "You run a brand and want to learn for your own business. See the Kickstart Course below.",
];

export default function Academy() {
  const lite = useLiteMotion();

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="WePix AI Academy · Tirupur · 6 months"
        headline="We train freshers the way we train our own team:"
        accent="on real brand work."
        dream="Six months of AI + Marketing, Design and Video Editing, or Development, on real brand work, in our Tirupur office."
        lead={`A stipend from month 3, then a full-time role at WePix from ${ACADEMY.salaryFrom} a month* when you clear the final review.`}
        secondary={{ href: "#tracks", label: "See the tracks" }}
        underButtons={
          <p>
            {ACADEMY.feeLine} *For students who clear the month-6 review. Pay depends on skills.
          </p>
        }
        facts={facts}
        aside={<ProgrammeCard />}
        primary={<ApplyButton className="w-full sm:w-auto" />}
      />

      <ProblemBlock
        lite={lite}
        story="College teaches you the theory. Every job post asks for two years of experience. Nobody teaches you the work in between."
        reframe="We teach it the only way it sticks: by doing the real work, from day one."
        causes={["In the tools we actually use.", "On real brand work.", "With a senior checking every piece."]}
        align="left"
      />

      {/* Tracks */}
      <section id="tracks" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Three tracks</Eyebrow>
            <h2 className={H2}>Pick the work you want to do every day</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Each track takes {ACADEMY.seatsPerTrack} students per intake, so every student gets a senior's time. Same six months, same rules, different craft.
            </p>
          </div>
          <TrackCards lite={lite} />
        </div>
      </section>

      <AudienceSection lite={lite} heading="A job-style programme, not a college course" audiences={audiences} notFor={notFor} />

      <ProgrammeSection />

      <ComparisonSection />

      <SelectionSection />

      <SecureSeatSection />

      <ScholarshipSection />

      <BrandOwnerBand />

      <FaqSection faqs={ACADEMY_FAQS} heading="Questions students ask us" />

      <ClosingBand
        title="Finish the course."
        accent={`Start earning ${ACADEMY.salaryFrom}+.`}
        text={`A full-time role at WePix itself when you clear the month-6 review, depending on your skills. ${ACADEMY.seatsPerTrack} seats per track.`}
        cta={<ApplyButton className="w-full sm:w-auto" />}
      >
        <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-[#FBFAF9]/50">
          The fee, stipend and job offer follow the programme agreement you sign before day one.
        </p>
      </ClosingBand>
    </Layout>
  );
}
