/**
 * Co-founder story: /santhosh. Rebuilt 9 Nov 2026 on the shared FounderPage template (old page had a
 * placeholder YouTube video and slang like "the math always maths"; removed).
 * Facts from Abdul (9 Nov 2026): childhood friend; team lead at Ventura Securities Limited, handling finances
 * in the stock market; joined WePix; now Principal Consultant, Co-founder and CFO, focused on the company's
 * finance control and principal consultation for brands. 2022 co-founder year is from the About page.
 * No video until Santhosh has a real one.
 */
import { Briefcase, Landmark, TrendingUp } from "lucide-react";
import { FounderPage } from "@/components/founders/FounderPage";

/** Name as Abdul gave it (9 Nov 2026). Spelling confirmed by Abdul 9 Nov 2026: Ventura. */
const PREVIOUS_EMPLOYER = "Ventura Securities Limited";

const Santhosh = () => (
  <FounderPage
    eyebrow="Co-founder story"
    name="Santhosh Ravichandran"
    role="Co-founder, CFO and Principal Consultant"
    portrait="/home/founder-santhosh-640.webp"
    lead={
      <p>
        Santhosh is Abdul's childhood friend. He came to WePix from the stock market, where he was a team lead at {PREVIOUS_EMPLOYER}. Today he keeps
        WePix's finances in control and is principal consultant for the brands we work with.
      </p>
    }
    facts={[
      { label: "Role", value: "Co-founder and CFO" },
      { label: "Also", value: "Principal Consultant" },
      { label: "Before WePix", value: `Team lead, ${PREVIOUS_EMPLOYER}` },
      { label: "Co-founder since", value: "2022" },
    ]}
    storyHeading="From the stock market to WePix"
    storyIntro="Santhosh spent his early career around money and markets. At WePix he brings that same discipline to every brand plan, so growth shows up in the profit, not just in the ad reports."
    story={[
      { when: "Growing up", what: "Santhosh and Abdul grow up as close friends." },
      { when: "Before WePix", what: `Team lead at ${PREVIOUS_EMPLOYER}, handling finances in the stock market.` },
      { when: "2022", what: "Joins Abdul as co-founder when WePix Digital Media LLP is registered." },
      { when: "Today", what: "Co-founder, CFO and Principal Consultant. He runs the company's finance control and advises brand owners as their principal consultant." },
    ]}
    focusHeading="What Santhosh does at WePix"
    focus={[
      { icon: Landmark, title: "Finance control", text: "Keeps WePix's own finances, cash flow and costs in check, so the company grows on solid ground." },
      { icon: Briefcase, title: "Principal consultant for brands", text: "Sits with brand owners on the big decisions: pricing, margins and where the money should go." },
      { icon: TrendingUp, title: "Profit first", text: "Checks every growth plan against the numbers, so growth doesn't quietly hurt the business." },
    ]}
    quote="Growth that quietly hurts the business isn't growth. We build every plan around profit first, so your numbers add up, not just your ad reports."
    signatureFont="font-signature2"
    other={{
      name: "Abdul Navas",
      role: "Founder",
      to: "/abdul",
      img: "/home/founder-abdul-640.webp",
      line: "Started with his own kidswear brand in 2016 and built WePix from what he learned.",
    }}
  />
);

export default Santhosh;
