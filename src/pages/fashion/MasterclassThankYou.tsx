/**
 * Masterclass thank-you: /fashion/masterclass/thank-you (Razorpay redirects here after payment).
 * The join link is NOT on this page: it is emailed by /api/masterclass-paid, so it can't be shared.
 * noindex (src/seo/pages.ts).
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow } from "@/components/offer/OfferBlocks";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";

const WHATSAPP = "https://wa.me/919342366970?text=" + encodeURIComponent("Hi, I paid for the fashion masterclass but didn't get my join link.");

export default function MasterclassThankYou() {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container max-w-2xl text-center">
          <CheckCircle2 className="mx-auto text-brand-text" size={48} aria-hidden="true" />
          <Eyebrow className="mt-6">Payment done</Eyebrow>
          <h1 className="font-display text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl">You're in. Check your email.</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Your join link for the fashion masterclass is on its way to the email you used on Razorpay. It usually arrives within a few minutes.
          </p>

          <div className="mx-auto mt-10 max-w-md space-y-3 text-left">
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <Mail className="mt-0.5 shrink-0 text-brand-text" size={20} aria-hidden="true" />
              <p className="text-[0.9375rem] leading-relaxed">
                <span className="font-semibold">Can't see it?</span> Look in Promotions or Spam, and search for "WePix masterclass".
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <MessageCircle className="mt-0.5 shrink-0 text-brand-text" size={20} aria-hidden="true" />
              <p className="text-[0.9375rem] leading-relaxed">
                <span className="font-semibold">Still nothing after 10 minutes?</span> WhatsApp us with your payment details and we'll send it right away.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-[0.9375rem] font-medium text-brand-foreground hover:bg-brand-deep"
            >
              WhatsApp us
            </a>
            <Link
              to="/fashion"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted"
            >
              Back to WePix Fashion
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
