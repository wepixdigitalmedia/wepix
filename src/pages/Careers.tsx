/**
 * Careers: /careers. Rebuilt 9 Nov 2026 (old page in .audit/Careers.before.tsx).
 * Abdul (9 Nov 2026): all four roles open; perks true: ESOPs for long-term people, paid leave policy,
 * work with the founders, paid AI tools; apply by email to hr@wepix.in; keep the existing photos for now
 * (replace when new ones are shot: some people in them have left). Freshers go to the WePix AI Academy.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ClosingBand, Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowRight, Bot, CalendarCheck, Clapperboard, Code2, Megaphone, PieChart, Share2, Sparkles, Users } from "lucide-react";

const HR = "hr@wepix.in";
const mailto = (role: string) =>
  `mailto:${HR}?subject=${encodeURIComponent(`Application: ${role}`)}&body=${encodeURIComponent("Hi WePix team,\n\nRole: " + role + "\nLinks to my work:\nCurrent city:\nNotice period:\n\nThanks,")}`;

const roles = [
  {
    icon: Megaphone,
    title: "Performance Marketer",
    summary: "Plan, launch and scale Meta ads for fashion and jewellery brands, and read the numbers every morning.",
    do: ["Build campaigns the Andromeda way: many different creatives, content targeting", "Write ad angles and creative briefs for the design team", "Decide what to kill and what to scale, and explain why"],
    fit: ["You've run Meta ads with real budgets", "You like numbers more than opinions"],
  },
  {
    icon: Clapperboard,
    title: "Video Editor",
    summary: "Cut reels and ad videos from raw footage for real brands, with AI tools in your kit.",
    do: ["Edit ads and reels with strong hooks and pacing", "Make several versions of one idea for testing", "Use AI video and voice tools where they save time"],
    fit: ["You have a reel of edits you're proud of", "You can take feedback and turn it around fast"],
  },
  {
    icon: Code2,
    title: "Shopify Developer",
    summary: "Build and improve Shopify stores that sell on phones, for fashion and jewellery brands.",
    do: ["Customise themes, sections and checkout", "Keep stores fast on phones", "Connect payments, tracking and marketing tools"],
    fit: ["You've shipped Shopify stores people actually buy from", "You care about speed and small details"],
  },
  {
    icon: Share2,
    title: "Social Media Manager",
    summary: "Run content calendars and posting for brands, working with our designers and editors.",
    do: ["Plan monthly content for each brand", "Write captions and hooks that get replies", "Track what works and do more of it"],
    fit: ["You write clear English and understand Instagram", "You're organised and hit dates"],
  },
];

const values = [
  { title: "Own it", text: "If something breaks, we fix it before we discuss whose fault it was. If something can be better, we make it better." },
  { title: "Stay curious", text: "New AI tools, new ad formats, new ways to work. If you stop learning here, you'll feel it fast." },
  { title: "Ship it", text: "Ideas are cheap. We test, learn and improve quickly. Done and checked beats perfect and late." },
];

const perks = [
  { icon: PieChart, title: "ESOPs for long-term people", text: "People who stay and grow with WePix can earn equity as the company grows." },
  { icon: CalendarCheck, title: "Paid leave", text: "A clear paid leave policy, so you can take care of life without worrying about work." },
  { icon: Users, title: "Work with the founders", text: "You work directly with Abdul and Santhosh, on real brands, from your first week." },
  { icon: Bot, title: "Paid AI tools", text: "Paid AI and software seats for your work, not free trials." },
];

const photos = [
  { src: "/careers-campaign-review-600.webp", alt: "Campaign review meeting at WePix" },
  { src: "/careers-late-night-builds-600.webp", alt: "The team working late on a launch" },
  { src: "/careers-team-celebration-600.webp", alt: "Team celebration at WePix" },
  { src: "/careers-team-party-600.webp", alt: "Team party at WePix" },
];

export default function Careers() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow>Careers at WePix</Eyebrow>
              <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
                Do the best work of your career, <span className="text-brand-text">on real brands.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                We grow fashion, jewellery and B2B brands from Tirupur, with AI tools most agencies haven't tried yet. If you like owning your work and seeing the numbers move, you'll fit in.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#roles" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-[0.9375rem] font-medium text-brand-foreground transition-colors hover:bg-brand-deep">
                  See open roles <ArrowDown size={16} aria-hidden="true" />
                </a>
                <Link to="/academy" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted">
                  I'm a fresher <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img src="/careers-team-collaboration-720.webp" alt="Moments from life at WePix" width={720} height={720} fetchPriority="high" decoding="async" className="w-full rounded-3xl border border-border object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section id="roles" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Open roles</Eyebrow>
            <h2 className={H2}>{roles.length} roles open now</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">Full-time roles for people with some experience. New to the field? Start with the WePix AI Academy.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {roles.map((r) => (
              <div key={r.title} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
                    <r.icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug">{r.title}</h3>
                    <p className="text-sm text-muted-foreground">Full-time</p>
                  </div>
                </div>
                <p className="mt-4 text-[0.9375rem] leading-relaxed">{r.summary}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">You'll</p>
                <ul className="mt-2 space-y-2">
                  {r.do.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">You'll fit if</p>
                <ul className="mt-2 flex-1 space-y-2">
                  {r.fit.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      <Sparkles className="mt-1 shrink-0 text-brand-text" size={14} aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={mailto(r.title)}
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2 self-start rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90"
                >
                  Apply for this role <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to apply */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>How to apply</Eyebrow>
            <h2 className={H2}>One email. Show us your work.</h2>
          </div>
          <ol className="space-y-6 lg:col-span-7">
            {[
              { t: `Email ${HR}`, d: 'Subject line: "Application: " and the role. The buttons above fill it in for you.' },
              { t: "Send your work, not just a CV", d: "Links to ads you ran, edits you made, stores you built or pages you manage. Work beats words." },
              { t: "A short task and a chat", d: "If it's a fit, we send a small task close to the real job, then meet you." },
            ].map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold", i === 0 ? "bg-brand text-brand-foreground" : "border border-border bg-background")} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold leading-snug">{s.t}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Perks */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>What you get</Eyebrow>
            <h2 className={H2}>Pay that grows with your skills, and more</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">Pay depends on your skills and the impact you make, and it's reviewed as you grow.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {perks.map((p) => (
              <div key={p.title} className="h-full rounded-2xl border border-border bg-card p-6">
                <p.icon className="text-brand-text" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className={H2}>Own it. Stay curious. Ship it.</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {values.map((v, i) => (
              <div key={v.title} className="h-full rounded-2xl border border-border bg-card p-6">
                <span className="font-display text-sm font-semibold text-brand-text">0{i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] font-semibold">
            {[
              { to: "/handbook", label: "Read the Handbook" },
              { to: "/people", label: "Meet the people" },
              { to: "/manifesto", label: "Read our Manifesto" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4">
                {l.label} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Life at WePix */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Life at WePix</Eyebrow>
            <h2 className={H2}>Work hard, celebrate the wins together</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
            {photos.map((p) => (
              <img key={p.src} src={p.src} alt={p.alt} width={600} height={600} loading="lazy" decoding="async" className="aspect-square w-full rounded-2xl border border-border object-cover" />
            ))}
          </div>
        </div>
      </section>

      <ClosingBand
        title="See yourself here?"
        accent="Send us your work."
        text={`Email ${HR} with the role in the subject line and links to your best work.`}
        cta={
          <a href={`mailto:${HR}?subject=${encodeURIComponent("Application: ")}`} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 text-[0.9375rem] font-medium text-brand-foreground transition-colors hover:bg-brand-deep sm:w-auto">
            Email {HR}
          </a>
        }
      />
    </Layout>
  );
}
