/**
 * People: /people. Rebuilt 9 Nov 2026 (old page in .audit/People.before.tsx).
 * Abdul (9 Nov 2026): removed Dhesini, Rineesha, Sasi Prabha and Gowthaman (resigned) and the four placeholder
 * names; Madhumitha and Krishnabrindha stay until their last day (remove within a week of it, DESIGN.md 8.1.3);
 * Chandru (Chandrasekar N, Hygiene Manager) added; later on 9 Nov Abdul asked to add the rest of the team: Kiruthika V,
 * Azhagirishankar K, Divya Dharshini, Gangadharan Balaji, Rathisa K (roles from Zoho People). Initials until photos are shot.
 * Group photo (/team/group-team.webp) removed on Abdul's ask, 9 Nov 2026.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ClosingBand, Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type Member = { name: string; role: string; bio: string; img?: { light: string; dark: string }; initials?: string };

const teams: { name: string; members: Member[] }[] = [
  {
    name: "Founders",
    members: [
      { name: "Abdul Navas", role: "Founder", bio: "Built WePix from the ground up. Strategy, ads and every big decision trace back to him.", img: { light: "/team/abdul.webp", dark: "/team/abdul-dark.webp" } },
      { name: "Santhosh Ravichandran", role: "Co-founder and CFO", bio: "Runs WePix's finance control and is principal consultant for brands. Makes sure every plan adds up.", img: { light: "/team/santhosh.webp", dark: "/team/santhosh-dark.webp" } },
    ],
  },
  {
    name: "Marketing",
    members: [
      { name: "Madhumitha", role: "Performance Marketer", bio: "Runs the Meta ads that drive sales, and keeps each brand's voice strong across platforms.", img: { light: "/team/madhumitha.webp", dark: "/team/madhumitha-dark.webp" } },
      { name: "Krishnabrindha", role: "Jr. Performance Marketer", bio: "Runs targeted campaigns and helps build the strategy that keeps brands growing.", img: { light: "/team/brindha.webp", dark: "/team/brindha-dark.webp" } },
      { name: "Kiruthika V", role: "Trainee Media Buyer", bio: "Learning media buying on real Meta ad accounts, with a senior checking every move.", initials: "KV" },
    ],
  },
  {
    name: "Design and video",
    members: [
      { name: "Hari Krishna", role: "Sr. Designer and Video Editor", bio: "Sets the quality bar for the team. Complex designs and polished edits, always on point.", img: { light: "/team/harikrishna.webp", dark: "/team/harikrishna-dark.webp" } },
      { name: "Kadhirvel", role: "Jr. Designer and Video Editor", bio: "Fresh ideas, clean execution. Handles designs and edits and keeps projects moving.", img: { light: "/team/kadirvel.webp", dark: "/team/kadirvel-dark.webp" } },
      { name: "Vashanth Ram", role: "Jr. Designer and Video Editor", bio: "Handles design and video with equal focus, and delivers what the brief needs.", img: { light: "/team/vashanth.webp", dark: "/team/vashanth-dark.webp" } },
    ],
  },
  {
    name: "Development",
    members: [
      { name: "Azhagirishankar K", role: "Shopify Developer", bio: "Builds and looks after Shopify stores for our brands, from set-up to fixes.", initials: "AK" },
      { name: "Jananika", role: "Jr. Shopify Developer", bio: "From store set-ups to platform fixes, she gets it done and keeps every store running smoothly.", img: { light: "/team/janani.webp", dark: "/team/janani-dark.webp" } },
      { name: "Divya Dharshini", role: "Trainee Developer", bio: "Learning development on real projects: store changes, pages and internal tools.", initials: "DD" },
    ],
  },
  {
    name: "Sales",
    members: [
      { name: "Gangadharan Balaji", role: "Business Development Associate", bio: "Talks to brand owners and businesses who want to grow, and helps them find the right plan.", initials: "GB" },
      { name: "Rathisa K", role: "Sales Executive", bio: "Handles sales conversations and follow-ups, so every enquiry gets a clear answer.", initials: "RK" },
    ],
  },
  {
    name: "Operations",
    members: [{ name: "Chandrasekar N (Chandru)", role: "Hygiene Manager", bio: "Reviews work against our task hygiene standards, so everything that leaves WePix is clean and on time.", initials: "CN" }],
  },
];

const total = teams.reduce((n, t) => n + t.members.length, 0);

export default function People() {
  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Our people</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
              The people who do <span className="text-brand-text">the work.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              No account managers passing messages along. The people below plan, design, edit, build and run the ads for every brand we work with, from our Tirupur HQ.
            </p>
          </div>
        </div>
      </section>

      {teams.map((t, ti) => (
        <section key={t.name} className={cn(SECTION, "border-t border-border py-12 md:py-16 lg:py-20", ti % 2 === 1 && "bg-muted/40")}>
          <div className="container">
            <Eyebrow>{t.members.length === 1 ? "1 person" : `${t.members.length} people`}</Eyebrow>
            <h2 className={H2}>{t.name}</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {t.members.map((m) => (
                <div key={m.name} className="flex h-full gap-4 rounded-2xl border border-border bg-card p-5">
                  {m.img ? (
                    <>
                      <img src={m.img.light} alt={m.name} width={80} height={80} loading="lazy" decoding="async" className="h-20 w-20 shrink-0 rounded-2xl object-cover dark:hidden" />
                      <img src={m.img.dark} alt="" aria-hidden="true" width={80} height={80} loading="lazy" decoding="async" className="hidden h-20 w-20 shrink-0 rounded-2xl object-cover dark:block" />
                    </>
                  ) : (
                    <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-foreground font-display text-xl font-semibold text-background" aria-hidden="true">
                      {m.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold leading-snug">{m.name}</p>
                    <p className="text-sm font-medium text-brand-text">{m.role}</p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-border py-12 md:py-16">
        <div className="container">
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-2xl">
              <Eyebrow>Join us</Eyebrow>
              <h2 className="font-display text-xl font-semibold leading-snug">Want to be on this page?</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                {total} people today, and we're hiring. Freshers can start with the WePix AI Academy.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link to="https://careers.wepix.in" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90">
                See open roles <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/academy" className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted">
                AI Academy
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand title="Want this team on your brand?" accent="Let's talk." text="A 30-minute call. We look at your brand and tell you honestly which plan fits, if any." />
    </Layout>
  );
}
