/**
 * B2B call page: /business/contact (menu: "Book a call").
 * Rewritten 9 Nov 2026 (old page in .audit/business-BusinessContact.before.tsx: "Cue the Epic Soundtrack",
 * FormSubmit form). The call goes through the shared GHL booking form, tagged with this page.
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { BookCall, Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { B2B } from "@/content/b2b";
import { cn } from "@/lib/utils";
import { Check, Mail, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP = "https://wa.me/919342366970?text=" + encodeURIComponent("Hi WePix, I'd like to talk about B2B growth for my business.");

const cover = [
  "Where your orders come from today, and where you want them from",
  "What a buyer sees when they check your company online",
  "Which plan fits: the B2B Growth Program, AI agents, or neither",
  "An honest answer on whether we're the right team for you",
];

export default function BusinessContact() {
  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>B2B · 30 minutes</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
              Book a call <span className="text-brand-text">with us.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Thirty minutes with our team about your factory, your buyers and what's slowing new orders down.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BookCall className="w-full sm:w-auto" />
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted"
              >
                <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>What we cover</Eyebrow>
            <h2 className={H2}>On the call</h2>
            <ul className="mt-6 space-y-3">
              {cover.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              The{" "}
              <Link to="/business" className="font-medium text-foreground underline underline-offset-4">
                B2B Growth Program
              </Link>{" "}
              starts at {B2B.price} for {B2B.months} months. We give you the exact price on the call.
            </p>
          </div>
          <div className="lg:col-span-6">
            <Eyebrow>Reach us</Eyebrow>
            <h2 className={H2}>Other ways to talk</h2>
            <ul className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed">
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-muted-foreground" size={16} aria-hidden="true" />
                <a href="mailto:hello@wepix.in" className="-my-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4">hello@wepix.in</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="shrink-0 text-muted-foreground" size={16} aria-hidden="true" />
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="-my-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4">+91 93423 66970</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-muted-foreground" size={16} aria-hidden="true" />
                <span>Sheriff Colony, Tirupur · HSR Layout, Bangalore</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
}
