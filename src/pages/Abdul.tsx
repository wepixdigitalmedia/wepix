/**
 * Founder story: /abdul. Rebuilt 9 Nov 2026 on the shared FounderPage template (old page had a placeholder
 * YouTube video, slang like "refuse to be mid" and an unexplained "MCS framework"; all removed).
 * Story facts are the same as the About page timeline.
 */
import { GraduationCap, Megaphone, Target } from "lucide-react";
import { FounderPage } from "@/components/founders/FounderPage";
import { VideoFacade, STRATEGY_PREVIEW, STRATEGY_VIDEO } from "@/components/shared/VideoFacade";
import { COMPANY_STATS } from "@/content/offers";

const Abdul = () => (
  <FounderPage
    eyebrow="Founder story"
    name="Abdul Navas"
    role="Founder, WePix Digital Media"
    portrait="/home/founder-abdul-640.webp"
    lead={
      <p>
        Abdul started his own kidswear brand in Tirupur in 2016, with no marketing experience. The mistakes he paid for with his own money became the
        system WePix now runs for {COMPANY_STATS.brandsServed} brands.
      </p>
    }
    facts={[
      { label: "Role", value: "Founder" },
      { label: "Based in", value: "Tirupur" },
      { label: "Started", value: "2016, with his own brand" },
      { label: "Brands served", value: `${COMPANY_STATS.brandsServed} (${COMPANY_STATS.asOf})` },
    ]}
    storyHeading="From one kidswear brand to WePix"
    storyIntro="Abdul learned marketing the hard way: on his own brand, with his own budget. That is why every new idea at WePix still runs on our money before it touches a client's."
    story={[
      { when: "2016", what: "Launches Drooling Baby, a kidswear brand, with no marketing experience. It doesn't work, and every mistake becomes a lesson." },
      { when: "2017 to 2018", what: "Sales stay flat and ads burn money. He learns digital marketing from scratch, pivots the brand and tries again." },
      { when: "2019", what: "The system finally works. Other brand owners start asking for help, and the demand is real." },
      { when: "2022", what: "Registers WePix Digital Media LLP with his childhood friend Santhosh Ravichandran as co-founder." },
      { when: "Today", what: `Leads growth strategy, content and Meta ads for WePix brands. ${COMPANY_STATS.brandsServed} brands served and ${COMPANY_STATS.adSpendManaged} in ad spend managed.` },
    ]}
    focusHeading="What Abdul does at WePix"
    focus={[
      { icon: Target, title: "Growth strategy", text: "Plans how each brand grows: what to sell, who to sell to and what to say." },
      { icon: Megaphone, title: "Content and Meta ads", text: "Runs the creative testing and ad structure WePix uses, built for Meta's Andromeda update." },
      { icon: GraduationCap, title: "Teaching", text: "Shares what works in the Fashion Brand Masterclass, 3 hours in Tamil." },
    ]}
    video={{
      heading: "How WePix grows brands, with Abdul.",
      text: "How we plan, launch and grow a brand, starting from Abdul's own kidswear shop. Tap to play.",
      player: <VideoFacade {...STRATEGY_VIDEO} preview={STRATEGY_PREVIEW} title="How WePix grows brands, with Abdul" />,
    }}
    quote="I grew up in Tirupur watching good garments fail because nobody marketed them well. WePix is the team I wish those brands had. Every new idea runs on our own money before it touches yours."
    signatureFont="font-signature"
    other={{
      name: "Santhosh Ravichandran",
      role: "Co-founder, CFO and Principal Consultant",
      to: "/santhosh",
      img: "/home/founder-santhosh-640.webp",
      line: "Abdul's childhood friend, who makes sure every plan adds up.",
    }}
  />
);

export default Abdul;
