/**
 * Data deletion instructions: /data-deletion. Added 9 Nov 2026.
 *
 * This is the stable URL for the "Data Deletion Instructions URL" field of the Meta app behind Meta KPI
 * (metakpi.wepix.in), and the deletion link for the Shopify app "WePix Meta KPI". Keep the path unchanged.
 * Short version also at /privacy#data-deletion.
 *
 * Automatic Shopify deletion depends on the app/uninstalled and shop/redact webhooks in ~/metakpi
 * (src/server/shopify/webhooks.js). If those change, update this page.
 *
 * Not legal advice. A lawyer should review this text before it is relied on.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow } from "@/components/offer/OfferBlocks";
import { ArrowRight, Mail } from "lucide-react";

const UPDATED = "9 Nov 2026";
const EMAIL = "hello@wepix.in";
const DELETE_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent("Data deletion request")}`;

const steps = [
  {
    title: "Send us an email",
    text: (
      <>
        Write to <a href={DELETE_MAIL} className="font-medium text-foreground underline underline-offset-4">{EMAIL}</a> with the subject "Data deletion request", from the email address you used with us where possible.
      </>
    ),
  },
  {
    title: "Tell us what to delete",
    text: "Your name and what the request is about: a website enquiry or application, your Meta KPI sign-in, or a brand's Meta KPI data. For a brand, add the Meta ad account ID or the Shopify store address (for example, yourbrand.myshopify.com).",
  },
  {
    title: "We confirm who you are",
    text: "For brand data we check that you are the owner or an admin of the ad account or store. We may reply with one question to confirm this.",
  },
  {
    title: "We delete and confirm",
    text: "We confirm receipt within 7 days and complete the deletion within 30 days. You get an email when it is done.",
  },
];

const deleted = [
  "Meta KPI: the brand's saved advertising data, daily history, creatives list, notes, settings and Ask (AI chat) conversations about the brand.",
  "Shopify data in Meta KPI: daily store and product totals, stock levels and the store's access token.",
  "Your Meta KPI sign-in details, if you are a former team member.",
  "Website enquiries, booking requests and applications you sent us, and your record in our CRM.",
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-10 md:pt-12">
      <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DataDeletion() {
  return (
    <Layout>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">Data deletion instructions</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              How to ask WePix Digital Media LLP to delete your data, including data held by Meta KPI (metakpi.wepix.in) from Meta ad accounts and Shopify stores.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: {UPDATED}</p>
            <a href={DELETE_MAIL} className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90 sm:w-auto">
              <Mail size={16} aria-hidden="true" /> Email a deletion request
            </a>
          </div>
        </div>
      </section>

      <div className="container max-w-3xl space-y-10 py-12 md:space-y-12 md:py-16">
        {/* Steps */}
        <section>
          <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">Ask us to delete your data</h2>
          <ol className="mt-6 space-y-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold tabular-nums" aria-hidden="true">{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold leading-snug">{s.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-foreground/85">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <Block title="Remove Meta KPI's access yourself">
          <p>A brand can stop Meta KPI reading its data at any time, without waiting for us:</p>
          <List
            items={[
              <><strong className="font-semibold text-foreground">Meta ad account:</strong> in Meta Business Suite, open Business settings, then Partners, and remove WePix Digital Media, or remove WePix's access to the ad account. Meta KPI stops reading the account at once. Then email us if you also want the data we already saved to be deleted.</>,
              <><strong className="font-semibold text-foreground">Shopify store:</strong> in the Shopify admin, open Settings, then Apps, and uninstall "WePix Meta KPI". The access token stops working and all of the store's data in Meta KPI is deleted automatically, with no email needed.</>,
            ]}
          />
        </Block>

        <Block title="What we delete">
          <List items={deleted} />
          <p>
            Meta KPI never stores the names, email addresses, phone numbers or postal addresses of a brand's customers, so there is no customer-level data to delete from it.
          </p>
        </Block>

        <Block title="What we may keep">
          <List
            items={[
              "Invoices, contracts and tax records that Indian law requires us to keep, generally for 8 years.",
              "A short log entry that a brand's data was deleted, with the date and who asked, so we can prove the deletion.",
              "Server backups, which are overwritten within 30 days.",
            ]}
          />
        </Block>

        <Block title="Questions">
          <p>
            Our Grievance Officer is N Abdul Navas, Founder, WePix Digital Media LLP, 32, First Floor, Kurunji Nagar, Second Street, Sheriff Colony Extension, Tiruppur, Tamil Nadu 641604, India. Email <a href={DELETE_MAIL} className="font-medium text-foreground underline underline-offset-4">{EMAIL}</a>.
          </p>
          <Link to="/privacy" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4">
            Read the full privacy policy <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Block>
      </div>
    </Layout>
  );
}
