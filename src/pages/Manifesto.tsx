/**
 * Manifesto: /manifesto. Rewritten 9 Nov 2026 in WePix's own voice (Abdul), from the spirit of the old
 * 21 principles (old page in .audit/Manifesto.before.tsx). Removed: profanity, "per-share value",
 * borrowed book titles. Ties to the About mission: ₹1,000 crore by 2035.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ClosingBand, Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

const groups = [
  {
    title: "How we think",
    items: [
      { t: "Us, not me.", d: "We build something that outlasts any one of us. Credit is shared. Blame is not passed around." },
      { t: "Face the numbers.", d: "We decide with data, not guesses. When something fails, we find out why before we find out who." },
      { t: "Test small, then go big.", d: "New ideas get a cheap, fast test. Winners get the budget. Losers get dropped quickly, without drama." },
      { t: "Plan for bad days.", d: "We keep a buffer, spot risks early and never bet the company on one client, one tool or one person." },
    ],
  },
  {
    title: "How we work",
    items: [
      { t: "Do it today.", d: "Action beats discussion. No meeting ends without a clear owner and a date." },
      { t: "Same system, every time.", d: "Our methods are written down and followed. We improve them on purpose, not on mood." },
      { t: "Say it twice.", d: "We remind each other of the goal until it's done. Clear beats clever." },
      { t: "Good enough never is.", d: "We're proud of our wins and never satisfied with them. Next month should beat this one." },
    ],
  },
  {
    title: "How we treat people",
    items: [
      { t: "Clients are partners.", d: "We treat their money like our own and their brand like it matters, because to them it's everything." },
      { t: "We grow our own.", d: "We train people from inside, through the team and the WePix AI Academy, so our standards stay ours." },
      { t: "Hard on problems, kind to people.", d: "Performance issues are discussed openly, with time to improve. Nobody is ever humiliated." },
      { t: "Character first.", d: "Integrity, maturity and ownership matter more than any skill. Skills can be taught." },
    ],
  },
  {
    title: "How we grow",
    items: [
      { t: "Double every year.", d: "We aim to grow at least 100% every year, in good markets and bad ones." },
      { t: "Our competition is yesterday.", d: "We don't chase other agencies. We chase our own last best month." },
      { t: "Back to basics when it's hard.", d: "In tough times we return to the habits that built us and stack small wins until momentum comes back." },
    ],
  },
];

const count = groups.reduce((n, g) => n + g.items.length, 0);

export default function Manifesto() {
  let n = 0;
  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Our manifesto</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
              {count} rules we <span className="text-brand-text">actually live by.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              How we think, work, treat people and grow. On the road to a ₹1,000 crore company by 2035, these don't change.
            </p>
          </div>
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.title} className={cn(SECTION, "border-t border-border py-12 md:py-16 lg:py-20", gi % 2 === 1 && "bg-muted/40")}>
          <div className="container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Eyebrow>Part {gi + 1}</Eyebrow>
              <h2 className={H2}>{g.title}</h2>
            </div>
            <ol className="space-y-6 lg:col-span-8">
              {g.items.map((it) => {
                n += 1;
                return (
                  <li key={it.t} className="flex gap-4 border-b border-border pb-6 last:border-0 last:pb-0">
                    <span className="w-8 shrink-0 font-display text-lg font-semibold tabular-nums text-brand-text">{String(n).padStart(2, "0")}</span>
                    <div>
                      <p className="font-display text-xl font-semibold leading-snug">{it.t}</p>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">{it.d}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ))}

      <section className="border-t border-border py-12 md:py-16">
        <div className="container flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] font-semibold">
          {[
            { to: "/about", label: "Read our story" },
            { to: "/handbook", label: "Read the Handbook" },
            { to: "https://careers.wepix.in", label: "See open roles" },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4">
              {l.label} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <ClosingBand title="Sound like your kind of team?" accent="Let's talk." text="A 30-minute call about your brand. We'll tell you honestly which plan fits, if any." />
    </Layout>
  );
}
