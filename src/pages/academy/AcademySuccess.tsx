/**
 * /academy/application-success (and /academy/success redirects here). noindex.
 * Rewritten 9 Nov 2026 for the WePix AI Academy (old copy in .audit/academy-AcademySuccess.before.tsx).
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow } from "@/components/offer/OfferBlocks";
import { APPLICATION_FEE } from "@/content/academy";
import { CheckCircle2, MessageCircle } from "lucide-react";

const WHATSAPP = "https://wa.me/919342366970?text=" + encodeURIComponent("Hi WePix, I just applied to the WePix AI Academy.");

export default function AcademySuccess() {
  return (
    <Layout>
      <section className="py-16 md:py-28">
        <div className="container max-w-2xl text-center">
          <CheckCircle2 className="mx-auto text-green-600" size={44} aria-hidden="true" />
          <Eyebrow className="mt-6">WePix AI Academy</Eyebrow>
          <h1 className="font-display text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl">Got it. Your application is in.</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Watch your WhatsApp and email. We'll send your 48-hour test task and the {APPLICATION_FEE.amount} payment link. The fee is refunded once you submit the task.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90"
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
            </a>
            <Link to="/academy" className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted">
              Back to the Academy
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
