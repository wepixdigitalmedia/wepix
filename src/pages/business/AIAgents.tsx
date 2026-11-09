/**
 * AI Employees and AI Agents: /business/ai-agents.
 *
 * Rewritten 9 Nov 2026 (old page in .audit/business-AIAgents.before.tsx: "AI army", "Karen from HR",
 * href="#" links). Abdul: AI Employees (Meta Ads employee for D2C, lead gen employee for B2B) plus
 * custom agents for manufacturers, price on the call. Facts in src/content/b2b.ts.
 */
import { Layout } from "@/components/layout/Layout";
import { Card, ClosingBand, Eyebrow, FaqSection, H2, OfferHero, REVEAL, Reveal, SECTION, type Fact } from "@/components/offer/OfferBlocks";
import { AI_AGENTS, AI_EMPLOYEES, AI_FAQS } from "@/content/b2b";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { Bot, Check, ClipboardList, Hand, MessageCircle, PackageSearch, UserCheck, BookOpen } from "lucide-react";

const facts: Fact[] = [
  { label: "Works on", value: "WhatsApp, website, email" },
  { label: "Built on", value: "Your catalogue and SOPs" },
  { label: "Hands off to", value: "A person on your team" },
  { label: "Price", value: "Quoted after a call" },
];

const agentIcons = [MessageCircle, PackageSearch, UserCheck, BookOpen];

const steps = [
  { title: "A 30-minute call", text: "We map one job the agent should do, where it runs and when it hands over to a person." },
  { title: "We build it on your data", text: "Catalogue, SOPs and past answers. You test it on real questions before it goes live." },
  { title: "It goes live, we watch it", text: "We check its conversations in the first weeks and fix what it gets wrong." },
];

export default function AIAgents() {
  const lite = useLiteMotion();

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="AI Employees and AI Agents · built by WePix"
        headline="Let AI handle the repeat work,"
        accent="and your team handle the buyers."
        dream="AI Employees for daily jobs and custom agents for manufacturers, trained on your own data."
        lead="They answer enquiries, follow up and keep watch on your numbers. Anything serious or about money goes to a person on your team."
        secondary={{ href: "#employees", label: "See what they do" }}
        underButtons={<p>Priced per job, quoted after a 30-minute call.</p>}
        weDo={["Map the job with you", "Build it on your catalogue and SOPs", "Connect WhatsApp, website, email or Meta", "Watch and fix it in the first weeks"]}
        youDo={["Tell us the questions it can answer", "Approve before it goes live", "Take the conversations it hands over"]}
        facts={facts}
      />

      {/* AI Employees */}
      <section id="employees" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>AI Employees</Eyebrow>
            <h2 className={H2}>Two AI Employees for jobs that repeat every day</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {AI_EMPLOYEES.map((e) => (
              <Card key={e.name} className="h-full">
                <div className="flex h-full flex-col p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
                      <Bot size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug">{e.name}</h3>
                      <p className="text-sm text-muted-foreground">For {e.for}</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex-1 space-y-3">
                    {e.does.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-[0.9375rem] leading-snug">
                        <Check className="mt-0.5 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                    <Hand className="mt-0.5 shrink-0" size={14} aria-hidden="true" />
                    <span>{e.handsOff}</span>
                  </p>
                </div>
              </Card>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Custom agents */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Custom agents for manufacturers</Eyebrow>
            <h2 className={H2}>Agents built around how a factory actually works</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
            {AI_AGENTS.map((a, i) => {
              const Icon = agentIcons[i] ?? ClipboardList;
              return (
                <Card key={a.name} className="h-full">
                  <div className="p-6">
                    <Icon className="text-brand-text" size={22} aria-hidden="true" />
                    <h3 className="mt-4 font-display text-lg font-semibold">{a.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{a.where}</p>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{a.does}</p>
                  </div>
                </Card>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className={H2}>From call to live agent in three steps</h2>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {steps.map((s, i) => (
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
        </div>
      </section>

      <FaqSection faqs={AI_FAQS} heading="Questions business owners ask us" />

      <ClosingBand title="Pick one repeat job." accent="We'll show you the agent for it." text="A 30-minute call. We map the job, where it runs and when it hands over, then quote." />
    </Layout>
  );
}
