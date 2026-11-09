/**
 * WePix AI Academy application: /academy/apply (?track=ai-marketing etc. picks the track).
 *
 * The form is the existing GHL form, shown inline (not a popup) so it works well on phones. The track
 * goes into the form as PageVariable, so the team sees which track each applicant picked.
 * ₹500 fee: Abdul is making the Razorpay page. Until APPLICATION_FEE.payUrl is set, the page says
 * the team sends the payment link on WhatsApp after the form.
 */
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { TRACK_ICONS } from "@/components/academy/AcademyBlocks";
import { SecuredByRazorpay } from "@/components/offer/SecuredByRazorpay";
import { ACADEMY, APPLICATION_FEE, SELECTION_STEPS, TRACKS, applicationFormUrl, trackBySlug } from "@/content/academy";
import { cn } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

const WHATSAPP = "https://wa.me/919342366970?text=" + encodeURIComponent("Hi WePix, I have a question about the WePix AI Academy application.");

export default function AcademyApply() {
  const [params, setParams] = useSearchParams();
  const picked = trackBySlug(params.get("track"));
  const track = picked ?? TRACKS[0];

  const pick = (slug: string) => {
    setParams({ track: slug }, { replace: true, preventScrollReset: true });
  };

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>WePix AI Academy · first intake {ACADEMY.firstIntakeInline}</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
              Apply for a seat at the <span className="text-brand-text">WePix AI Academy</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              The form takes five minutes. {ACADEMY.seatsPerTrack} seats per track, six months in our Tirupur office, Monday to Saturday. Programme fee {ACADEMY.fee}, EMI available.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {SELECTION_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border bg-card p-4 md:p-5">
                <span className={cn("flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold", i === 0 ? "bg-brand text-brand-foreground" : "border border-border")} aria-hidden="true">
                  {i + 1}
                </span>
                <p className="mt-3 text-[0.9375rem] font-semibold leading-snug">{s.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-12 md:py-20">
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Step 1</Eyebrow>
            <h2 className={H2}>Pick your track</h2>
            <div role="radiogroup" aria-label="Track" className="mt-6 grid grid-cols-1 gap-3">
              {TRACKS.map((t) => {
                const Icon = TRACK_ICONS[t.slug];
                const active = t.slug === track.slug;
                return (
                  <button
                    key={t.slug}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => pick(t.slug)}
                    className={cn(
                      "flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                      active ? "border-foreground bg-card" : "border-border bg-background hover:border-foreground/30",
                    )}
                  >
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", active ? "bg-foreground text-background" : "bg-muted")}>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="flex-1 text-[0.9375rem] font-medium leading-snug">{t.name}</span>
                    <span className={cn("h-4 w-4 shrink-0 rounded-full border-2", active ? "border-brand bg-brand" : "border-border")} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {track.laptop && (
              <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold">A gaming laptop is mandatory</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {ACADEMY.laptopLine} {ACADEMY.laptopEmiLine}
                </p>
              </div>
            )}

            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">The {APPLICATION_FEE.amount} application fee</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                Refunded to everyone who submits the 48-hour test task, selected or not. It only keeps out people who won't do the task.
              </p>
              {APPLICATION_FEE.payUrl ? (
                <>
                  <a
                    href={APPLICATION_FEE.payUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90 sm:w-auto"
                  >
                    Pay the {APPLICATION_FEE.amount} fee
                  </a>
                  <SecuredByRazorpay className="mt-3" />
                </>
              ) : (
                <p className="mt-3 text-[0.9375rem] leading-relaxed">After you send the form, we WhatsApp you the payment link along with your test task.</p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>Your application</Eyebrow>
            <h2 className={H2}>Your details for {track.name}</h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
              <iframe
                key={track.slug}
                src={applicationFormUrl(track.name)}
                title={`Application form for ${track.name}`}
                loading="lazy"
                className="block w-full border-0"
                style={{ height: 720 }}
              />
            </div>
            <div className="mt-4 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:gap-4">
              <span>Form not loading? Send us your name and track.</span>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl border border-border px-4 font-medium text-foreground transition-colors hover:bg-muted"
              >
                <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container max-w-3xl">
          <Eyebrow>What happens next</Eyebrow>
          <h2 className={H2}>After you apply</h2>
          <ol className="mt-8 space-y-6">
            {[
              { t: "We send your test task", d: `On WhatsApp and email, with the ${APPLICATION_FEE.amount} payment link. You get 48 hours once you start.` },
              { t: "You submit the task", d: "Your fee is refunded once the task is in, whether you're selected or not." },
              { t: "We meet you", d: "Shortlisted students get a short interview with the team." },
              { t: "Offer and agreement", d: "Selected students get an offer and a written programme agreement to read and sign before day one." },
            ].map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold" aria-hidden="true">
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
    </Layout>
  );
}
