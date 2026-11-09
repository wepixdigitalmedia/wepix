/**
 * Terms of service: /terms. Rewritten 9 Nov 2026 (old page in .audit/Terms.before.tsx).
 * Kept from the old page: IP passes on full payment, client responsibilities, pause for unpaid invoices, liability
 * capped at fees paid, 30 days' notice to end, Indian law and Tirupur courts. Added: no outcome guarantees
 * (DESIGN.md 10.3), third-party platforms, ad spend, confidentiality, Meta KPI, website use.
 *
 * Not legal advice. A lawyer should review this text before it is relied on.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow } from "@/components/offer/OfferBlocks";

const UPDATED = "9 Nov 2026";
const EMAIL = "hello@wepix.in";

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Who these terms are with",
    body: (
      <p>
        These terms are an agreement between you and WePix Digital Media LLP ("WePix", "we", "us"), a limited liability partnership registered in India (LLPIN ABZ-4015) with its head office in Tirupur, Tamil Nadu. They apply when you use www.wepix.in, buy a programme or course, or work with us as a client. By doing any of these, you accept these terms. If you do not agree, please do not use our website or services.
      </p>
    ),
  },
  {
    title: "Our services",
    body: (
      <>
        <p>
          WePix provides digital marketing, Meta advertising, Shopify store development, product shoots, AI content through WePix AI Studio, B2B growth services, training through WePix Academy and related consulting.
        </p>
        <p>
          The exact work, timelines, fees and deliverables for each client are set out in a written proposal, quotation or agreement. If that document and these terms disagree, the signed document wins.
        </p>
      </>
    ),
  },
  {
    title: "No guarantee of results",
    body: (
      <p>
        Advertising and sales depend on many things outside our control, including the product, price, stock, competition, the platforms' own systems and the market. We commit to doing the agreed work well and on the agreed dates. We do not guarantee any level of sales, revenue, return on ad spend, leads or followers, and no proposal, case study, number or example on our website is a promise of the same result for you. Where we offer a service promise on our own work, such as a launch date, its conditions are written in the proposal.
      </p>
    ),
  },
  {
    title: "Your responsibilities as a client",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Give us accurate information, timely feedback and approvals, and the access we need to your ad accounts, store, pages and tools.</li>
        <li>Make sure you own or have permission to use the products, photos, logos, music and other material you give us, and that your products and claims follow the law.</li>
        <li>Follow the rules of the platforms you use, including Meta's Advertising Standards and Shopify's terms.</li>
        <li>Delays caused by late information, approvals or access move the timeline by the same amount. We are not responsible for those delays.</li>
      </ul>
    ),
  },
  {
    title: "Fees, ad spend and payment",
    body: (
      <>
        <p>
          Fees and payment dates are stated in the proposal or on the programme page, plus GST where it applies. Refunds, where offered, follow the terms written in that proposal or programme page.
        </p>
        <p>
          Advertising budgets are paid by you directly to Meta, Google or the platform concerned. They are separate from our fees.
        </p>
        <p>
          Late payments may attract additional charges, and we may pause or end the work while an invoice is overdue.
        </p>
      </>
    ),
  },
  {
    title: "Intellectual property",
    body: (
      <>
        <p>
          Everything we create for you (designs, creatives, videos, copy, code and store themes) stays the property of WePix until the related invoices are paid in full. On full payment, you own the final deliverables made for you, unless the agreement says otherwise.
        </p>
        <p>
          We keep ownership of our own methods, templates, frameworks, software and know-how, including Meta KPI and our internal tools. You get the right to use them only as part of the service.
        </p>
        <p>
          We may show work we did for you in our portfolio, case studies and ads only with your written permission.
        </p>
      </>
    ),
  },
  {
    title: "Third-party platforms",
    body: (
      <p>
        Our work runs on platforms owned by others, such as Meta, Shopify, Google, WhatsApp and GoHighLevel. Those companies can change their rules, prices or features, reject ads, or limit or suspend accounts. We follow their rules and help you respond when this happens, but we are not responsible for their decisions or for outages on their side.
      </p>
    ),
  },
  {
    title: "Meta KPI",
    body: (
      <p>
        Meta KPI (metakpi.wepix.in) is our internal reporting dashboard for client brands. When you share your Meta ad account or install the "WePix Meta KPI" Shopify app, you allow us to read the data described in our <Link to="/privacy#meta-kpi" className="font-medium text-foreground underline underline-offset-4">privacy policy</Link>, with read-only permissions, to report on and improve your advertising. You can remove that access at any time, as explained on our <Link to="/data-deletion" className="font-medium text-foreground underline underline-offset-4">data deletion page</Link>. Numbers in Meta KPI come from Meta and Shopify and can differ slightly from what those platforms show later, for example while Meta updates its attribution.
      </p>
    ),
  },
  {
    title: "Confidentiality",
    body: (
      <p>
        We keep your business information, numbers, customer data and login details confidential and use them only to deliver our services. You keep our pricing, proposals, methods and internal tools confidential. This continues after our work together ends.
      </p>
    ),
  },
  {
    title: "Using our website",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Do not copy, resell or republish our content, videos or course material without written permission.</li>
        <li>Do not try to break, overload or get unauthorised access to the website, Meta KPI or our other systems.</li>
        <li>Information on the website is general. It is not advice for your specific business until we have agreed to work together.</li>
      </ul>
    ),
  },
  {
    title: "Limitation of liability",
    body: (
      <p>
        To the extent the law allows, WePix is not liable for indirect, incidental or consequential losses, such as lost profits, lost sales or lost data, arising from our website or services. Our total liability for any claim is limited to the fees you paid us for the specific service the claim relates to.
      </p>
    ),
  },
  {
    title: "Ending the work",
    body: (
      <p>
        Either side can end a service agreement by giving 30 days' written notice, unless the agreement sets a fixed term. We may end it immediately if you seriously breach these terms or the agreement, or if continuing would break the law or a platform's rules. Fees for work done up to the end date remain payable, and at the end we return or delete your data as explained in our privacy policy.
      </p>
    ),
  },
  {
    title: "Governing law and disputes",
    body: (
      <p>
        These terms are governed by the laws of India. We will first try to settle any dispute by talking to each other in good faith. If that does not work within 30 days, the courts in Tirupur, Tamil Nadu will have exclusive jurisdiction.
      </p>
    ),
  },
  {
    title: "Changes and general terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top shows the latest version, and changes do not affect work already agreed in a signed document. If any part of these terms cannot be enforced, the rest still applies. Not enforcing a right straight away does not mean we have given it up.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        For questions about these terms, email{" "}
        <a href={`mailto:${EMAIL}`} className="font-medium text-foreground underline underline-offset-4">{EMAIL}</a> or call +91 93423 66970. Legal and company details are on our <Link to="/legal" className="font-medium text-foreground underline underline-offset-4">legal page</Link>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <Layout>
      <section className="border-b border-border">
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">Terms of service</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              The terms for using www.wepix.in and for working with WePix Digital Media LLP.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: {UPDATED}</p>
          </div>
        </div>
      </section>

      <div className="container max-w-3xl space-y-10 py-12 md:space-y-12 md:py-16">
        {sections.map((s, i) => (
          <section key={s.title} className="border-t border-border pt-10 first:border-t-0 first:pt-0 md:pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Section {i + 1}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{s.title}</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">{s.body}</div>
          </section>
        ))}
      </div>
    </Layout>
  );
}
