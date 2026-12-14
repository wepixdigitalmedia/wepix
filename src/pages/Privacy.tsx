/**
 * Privacy policy: /privacy. Rewritten 9 Nov 2026 (old page in .audit/Privacy.before.tsx).
 *
 * Covers www.wepix.in, Meta KPI (metakpi.wepix.in) and the careers site (careers.wepix.in, added 22 Nov 2026,
 * facts checked against ~/wepix-careers: videos in a private Google Shared Drive, deleted 30 days after a decision). This page is the "Privacy Policy URL" for the Meta app and
 * the Shopify app "WePix Meta KPI". The "Data Deletion Instructions URL" is /data-deletion (summary at #data-deletion).
 *
 * Facts below were checked against the Meta KPI code on 9 Nov 2026 (~/metakpi): Meta System User with ads_read and
 * read_insights; 13 read-only Shopify scopes; snapshots kept 7 days (src/server/sync/scheduler.js); activity, API and
 * notification logs 90 days; Shopify data deleted on app/uninstalled and shop/redact (src/server/shopify/webhooks.js);
 * brand data deleted on the offboarding day (src/server/routes/lifecycle.js); free AI models never get Shopify tools
 * (src/server/ai/tools.js). If any of these change in Meta KPI, update this page in the same release.
 *
 * Shopify requires the app itself to handle the mandatory compliance webhooks (customers/data_request,
 * customers/redact, shop/redact). That lives in ~/metakpi, not here: keep them subscribed in the Shopify Dev
 * Dashboard and keep the handler working, or the promises in section 5 stop being true.
 *
 * Client logins (Meta KPI 2.27.0, 10 Dec 2026) are in section 5.9. Facts checked against ~/metakpi: src/server/auth.js
 * (client sessions end after 30 minutes idle, at most 7 days), src/server/config.js (mail from noreply@updates.wepix.in
 * through Resend), src/server/routes/clients.js (pause, delete, 2FA reset, recovery codes deleted with the login).
 *
 * Not legal advice. A lawyer should review this text before it is relied on.
 */
import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow } from "@/components/offer/OfferBlocks";
import { ArrowRight, Mail } from "lucide-react";

const UPDATED = "10 Dec 2026";
const EMAIL = "hello@wepix.in";

const contents = [
  { id: "who-we-are", title: "Who we are" },
  { id: "scope", title: "What this policy covers" },
  { id: "website", title: "Information we collect on wepix.in" },
  { id: "use", title: "How we use it and why" },
  { id: "meta-kpi", title: "Meta KPI (metakpi.wepix.in)" },
  { id: "careers", title: "Careers site (careers.wepix.in)" },
  { id: "data-deletion", title: "Data deletion instructions" },
  { id: "client-data", title: "Data we handle for client brands" },
  { id: "sharing", title: "Who we share data with" },
  { id: "transfers", title: "Where data is stored" },
  { id: "retention", title: "How long we keep data" },
  { id: "security", title: "How we protect data" },
  { id: "rights", title: "Your rights" },
  { id: "children", title: "Children" },
  { id: "cookies", title: "Cookies" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact and grievance officer" },
];

const shopifyScopes = [
  { scope: "read_orders", use: "Order totals, refunds, cancellations, payment type (COD or prepaid), discount codes used and the marketing source of each order." },
  { scope: "read_products", use: "Product names, prices and images, so sales can be shown per product and matched to the ads that promote them." },
  { scope: "read_product_listings", use: "Which products are published on the online store." },
  { scope: "read_inventory", use: "Stock levels per product, so we do not advertise products that are out of stock." },
  { scope: "read_inventory_counts", use: "Daily stock counts for the stock report." },
  { scope: "read_analytics", use: "Store sessions and conversion numbers from Shopify Analytics." },
  { scope: "read_analytics_annotations", use: "Notes the store has added to its analytics timeline, shown next to the ad numbers." },
  { scope: "read_reports", use: "Shopify's own sales reports, to check our totals against Shopify's." },
  { scope: "read_checkouts", use: "Checkout counts, to see where buyers drop off between add to cart and purchase." },
  { scope: "read_discounts", use: "Discount names, dates and usage, to see which offers drive sales." },
  { scope: "read_marketing_events", use: "Marketing activities recorded in Shopify, compared with Meta ad activity." },
  { scope: "read_online_store_pages", use: "Store page titles and links, so landing pages used in ads can be named in reports." },
  { scope: "read_content", use: "Store content such as blog posts and pages that ads link to." },
];

const retention = [
  { what: "Website enquiries and booking requests", keep: "Up to 24 months after our last contact, unless you become a client." },
  { what: "Client contracts, invoices and tax records", keep: "As long as Indian tax and LLP law requires, generally 8 years." },
  { what: "Job and Academy applications", keep: "Up to 12 months after the hiring or admission decision." },
  { what: "Self-interview video answers on careers.wepix.in", keep: "Deleted 30 days after a \"not selected\" or withdrawn decision. Kept in the staff record if you are hired." },
  { what: "Meta KPI saved copies (the 06:00 IST snapshot)", keep: "7 days, then deleted automatically." },
  { what: "Meta KPI daily ad and store history", keep: "While the brand works with WePix. On offboarding it is deleted on the date agreed with the brand." },
  { what: "Shopify data in Meta KPI", keep: "Deleted as soon as the store uninstalls the app, and the access token is removed at once." },
  { what: "Meta KPI activity, API and alert logs", keep: "90 days. Daily counts with no personal details are kept longer." },
  { what: "Ask (AI chat) conversations", keep: "Until the team member deletes the chat, or the brand's data is deleted." },
  { what: "Meta KPI sign-in session (WePix team)", keep: "14 days, or until you sign out." },
  { what: "Meta KPI sign-in session (client staff)", keep: "Ends after 30 minutes without use, and after 7 days at most, or when you sign out." },
  { what: "Meta KPI client logins", keep: "Until WePix deletes the login, or you ask us to. Deleting removes the login, its sessions and recovery codes. Usage counts are kept for reporting." },
  { what: "Server backups", keep: "Up to 30 days, then overwritten." },
];

function Section({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border pt-10 md:pt-12">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Section {n}</p>
      <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}

function H3({ id, children }: { id?: string; children: ReactNode }) {
  return <h3 id={id} className="scroll-mt-24 pt-4 font-display text-lg font-semibold leading-snug text-foreground md:text-xl">{children}</h3>;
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

function Mailto({ subject }: { subject?: string }) {
  const href = `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return (
    <a href={href} className="font-medium text-foreground underline underline-offset-4">
      {EMAIL}
    </a>
  );
}

export default function Privacy() {
  // Deep links such as /privacy#data-deletion: the page loads lazily, so scroll once it has rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const raf = requestAnimationFrame(() => document.getElementById(decodeURIComponent(id))?.scrollIntoView());
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">Privacy policy</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              How WePix Digital Media LLP collects, uses, stores and deletes personal and business data on www.wepix.in, in Meta KPI, our ad reporting dashboard at metakpi.wepix.in, and on our careers site at careers.wepix.in.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: {UPDATED}</p>
          </div>
        </div>
      </section>

      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contents */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-card p-5 md:p-6 lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">On this page</p>
              <ol className="mt-3">
                {contents.map((c, i) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="flex min-h-11 items-center gap-3 text-[0.9375rem] text-foreground/85 hover:text-foreground">
                      <span className="w-5 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{i + 1}</span>
                      <span>{c.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="min-w-0 max-w-3xl space-y-10 md:space-y-12 lg:col-span-8">
            {/* Short version */}
            <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">The short version</p>
              <div className="mt-4 text-base leading-relaxed text-foreground/85">
                <List
                  items={[
                    "We collect what you give us (enquiries, bookings, applications) and basic website usage data.",
                    "Meta KPI reads advertising numbers from Meta and store numbers from Shopify, only for brands that have given WePix access, and only with read-only permissions.",
                    "Meta KPI does not request or store the names, emails, phone numbers or addresses of any brand's customers.",
                    "Client staff we invite to Meta KPI can see only their own brand's numbers, read only. We keep what their login needs and simple counts of how they use the dashboard. Section 5.9 explains it.",
                    "On careers.wepix.in we collect what you need to apply and take our tests, including video answers. Ad and analytics tools load there only after you tap Accept.",
                    "We never sell data. We share it only with the service providers listed in section 9.",
                    "You can ask us to see, correct or delete your data at any time. Section 7 explains how to delete your data, including Meta KPI and careers data.",
                  ]}
                />
              </div>
            </div>

            <Section id="who-we-are" n={1} title="Who we are">
              <p>
                WePix Digital Media LLP ("WePix", "we", "us") is a limited liability partnership registered in India under the Limited Liability Partnership Act, 2008, LLPIN ABZ-4015. Our head office is in Tirupur, Tamil Nadu: 32, First Floor, Kurunji Nagar, Second Street, Sheriff Colony Extension, Tiruppur 641604. Our team also works from partnered co-working spaces in Chennai and Bangalore.
              </p>
              <p>
                For the purposes of India's Digital Personal Data Protection Act, 2023 (DPDP Act) and the EU and UK General Data Protection Regulation (GDPR), WePix is the data fiduciary (controller) for the data described in sections 3, 5 and 6, unless section 8 says otherwise.
              </p>
            </Section>

            <Section id="scope" n={2} title="What this policy covers">
              <List
                items={[
                  <>Our website <strong className="font-semibold text-foreground">www.wepix.in</strong> and its forms, booking pages, chat and WhatsApp links.</>,
                  "Enquiries, sales calls, client work, WePix Academy admissions and job applications.",
                  <><strong className="font-semibold text-foreground">Meta KPI</strong> at metakpi.wepix.in, including the Meta app and the Shopify app named "WePix Meta KPI" that it uses.</>,
                  <>Our careers site <strong className="font-semibold text-foreground">careers.wepix.in</strong>, where people apply for jobs at WePix, take our tests and book interviews.</>,
                ]}
              />
              <p>It does not cover other companies' websites or apps that we link to. Their own privacy policies apply there.</p>
            </Section>

            <Section id="website" n={3} title="Information we collect on wepix.in">
              <H3>Information you give us</H3>
              <List
                items={[
                  "Contact and booking forms: your name, email, phone number, brand or company name, city and what you need help with.",
                  "Masterclass and webinar sign-ups: your name, email and phone number.",
                  "WePix Academy applications: the details in your form, your CV or portfolio, and test task answers. Job applications are made on careers.wepix.in, see section 6.",
                  "WhatsApp, email and chat messages you send us.",
                ]}
              />
              <H3>Information collected automatically</H3>
              <List
                items={[
                  "Device and usage data: IP address, browser, device type, pages visited, the page you came from, and approximate location based on IP address.",
                  <>Cookies and similar tools, such as Google Analytics (loaded through Google Tag Manager) and the Meta Pixel, used to measure visits and our own ad campaigns. Details are in our <Link to="/cookie" className="font-medium text-foreground underline underline-offset-4">cookie policy</Link>.</>,
                  "Microsoft Clarity records how visitors scroll, tap and move on our website pages, to make heatmaps and session replays that show us where a page is confusing. Text typed into forms is hidden from these recordings.",
                ]}
              />
            </Section>

            <Section id="use" n={4} title="How we use it and why">
              <List
                items={[
                  "To reply to you, book and hold calls, and send the proposal or information you asked for. Basis: your consent and steps you asked us to take before a contract.",
                  "To deliver services we have agreed to provide. Basis: our contract with you or your company.",
                  "To send updates about masterclasses, programmes and offers. Basis: your consent. Every message has a way to unsubscribe, and you can also email us.",
                  "To understand how the website is used and to measure our own ads. Basis: your consent where the law requires it, otherwise our legitimate interest in running the business.",
                  "To keep records that tax, accounting and other laws require. Basis: legal obligation.",
                ]}
              />
              <p>We do not sell personal data, and we do not use it to make decisions about you that are based only on automated processing.</p>
            </Section>

            {/* Meta KPI */}
            <Section id="meta-kpi" n={5} title="Meta KPI (metakpi.wepix.in)">
              <p>
                Meta KPI is an internal reporting dashboard that WePix runs for the client brands whose advertising we manage. It brings together advertising results from Meta (Facebook and Instagram ads) and sales from the brand's Shopify store, so our team and the brand can see what the ads really earn. It is not offered to the public.
              </p>

              <H3>5.1 Who can use it</H3>
              <p>
                WePix team members sign in with a Google account on the wepix.in domain. Staff of a client brand can also sign in, but only if WePix invites them, and they see only their own brand's data. There is no public sign-up. Section 5.9 covers client logins. Access to brand accounts and user management is limited to WePix administrators.
              </p>

              <H3>5.2 Sign-in data for the WePix team</H3>
              <List
                items={[
                  "When a team member signs in with Google, we receive their name, email address and profile picture (Google's openid, email and profile permissions).",
                  "If a team member chooses \"Open in Google Sheets\", Google asks them for one more permission (drive.file). It lets Meta KPI create and open only the spreadsheet files it makes. It cannot see any other file in their Google Drive.",
                  "A signed session cookie keeps the team member signed in for up to 14 days.",
                ]}
              />

              <H3>5.3 Data from Meta (Marketing API)</H3>
              <p>
                Meta KPI reads data through Meta's Marketing API using a system user in WePix's own Meta Business Manager, with two read-only permissions: <strong className="font-semibold text-foreground">ads_read</strong> and <strong className="font-semibold text-foreground">read_insights</strong>. It can only read ad accounts that the brand has shared with WePix's Business Manager as a partner. It cannot create, edit, pause or delete any ad.
              </p>
              <p>What it reads:</p>
              <List
                items={[
                  "Ad account details: name, ID, currency, time zone and status.",
                  "Campaigns, ad sets and ads: names, IDs, status, objective, budget, schedule and optimisation settings.",
                  "Performance insights: spend, impressions, reach, frequency, clicks, click-through rate, cost per result, and results such as purchases, purchase value, leads, registrations and calls, as reported by Meta.",
                  "Breakdowns that Meta reports in aggregate, such as age range, gender, region, platform and placement. These are totals for groups of people, never data about one person.",
                  "Ad creatives: the ad text, headline, call to action, landing page link and links to the ad's images, video thumbnails and Instagram post.",
                ]}
              />
              <p>
                What it does not read: the personal profile, friends, messages or activity of any Facebook or Instagram user, the answers people submit in lead forms, or any data that identifies an individual. Video files are never copied to our server. Pictures are shown from Meta's own links.
              </p>

              <H3>5.4 Data from Shopify</H3>
              <p>
                A brand connects its store by installing the Shopify app "WePix Meta KPI" from its own Shopify admin. The app asks for these 13 read-only permissions, and uses each one for the purpose listed. It cannot change anything in the store.
              </p>
              <ul className="space-y-3">
                {shopifyScopes.map((s) => (
                  <li key={s.scope} className="rounded-xl border border-border bg-card p-4">
                    <code className="break-all rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">{s.scope}</code>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-foreground/85">{s.use}</p>
                  </li>
                ))}
              </ul>
              <p>
                From orders we use the order number, date, amount, refunds, payment type, discount codes, the marketing source of the visit (UTM tags) and the products bought, and whether it was the buyer's first order. <strong className="font-semibold text-foreground">Meta KPI never requests customer names, email addresses, phone numbers or postal addresses</strong>, and it does not store any record about an individual customer. What it saves are daily totals per store and per product: orders, sales, net sales, discounts, refunds, cancellations, COD and prepaid counts, new and returning buyer counts, and stock levels.
              </p>
              <p>
                The store's Shopify access token is stored encrypted (AES-256-GCM) and is used only by our server. It is never sent to a browser.
              </p>

              <H3>5.5 Why we use Meta and Shopify data</H3>
              <List
                items={[
                  "To report advertising results to the brand and to our team.",
                  "To compare the sales Meta reports with the orders the store actually received, and work out true return on ad spend.",
                  "To plan budgets and new creatives, spot ads that have stopped working, and raise alerts for our team.",
                ]}
              />
              <p>
                We do not sell this data, use it to build advertising profiles of people, use it to train AI models, or show one brand's data to another brand. We use Meta Platform Data and Shopify merchant data only as Meta's Platform Terms and Shopify's API Terms allow.
              </p>

              <H3>5.6 Ask, the AI chat inside Meta KPI</H3>
              <p>
                Team members can ask questions about a brand's numbers in plain language. Our server looks up the relevant stored numbers and sends them, with the question, to the AI model the team member picks. The model can only read data through our server and cannot change anything in Meta or Shopify.
              </p>
              <List
                items={[
                  "Claude models are reached through Anthropic's API. Under Anthropic's commercial terms, API inputs and outputs are not used to train its models. Claude may receive both Meta advertising numbers and Shopify store totals.",
                  "Free models are reached through OpenRouter. The providers of free models may log requests under their own terms, so free models receive Meta advertising numbers only. They never receive Shopify data.",
                  "We do not send names, email addresses or customer details to any AI model.",
                  "Chats are saved in Meta KPI so the team member can return to them. They can delete a chat at any time, and chats are deleted with the brand's data.",
                ]}
              />

              <H3>5.7 How a brand disconnects</H3>
              <List
                items={[
                  <><strong className="font-semibold text-foreground">Meta:</strong> in Meta Business Suite, open Business settings, then Partners, and remove WePix Digital Media, or remove WePix's access to the ad account. Meta KPI stops reading that account at once.</>,
                  <><strong className="font-semibold text-foreground">Shopify:</strong> in the Shopify admin, open Settings, then Apps, and uninstall "WePix Meta KPI". The access token stops working and all of the store's data in Meta KPI is deleted automatically.</>,
                  <>Or email <Mailto subject="Disconnect Meta KPI" /> and we will do it for you.</>,
                ]}
              />

              <H3>5.8 Shopify privacy requests</H3>
              <p>
                Meta KPI responds to Shopify's mandatory privacy webhooks. Because it holds no customer-level data, a customer data request or customer deletion request has nothing to return or erase. When a store uninstalls the app, or Shopify sends a shop deletion request, all of that store's data is deleted, well within the 30 days Shopify allows.
              </p>

              <H3 id="client-logins">5.9 Client logins</H3>
              <p>
                From 10 December 2026, WePix can invite staff of a client brand to view that brand's own dashboard on metakpi.wepix.in. Nobody can sign up on their own. A WePix administrator sends the invite.
              </p>
              <p><strong className="font-semibold text-foreground">What a client can see.</strong> Only the advertising and store numbers of their own brand or brands, read only. They cannot change anything in Meta, Shopify or Meta KPI, and they never see another brand's data.</p>
              <p><strong className="font-semibold text-foreground">What we keep for sign-in.</strong></p>
              <List
                items={[
                  "Your name, company and work email.",
                  "Your password, stored only as a salted and peppered one-way hash. Nobody at WePix can read your password.",
                  "The secret for your authenticator app (needed every time you sign in), stored encrypted.",
                  "Your recovery codes, stored only as hashes.",
                  "A record of sign-in events: the time, IP address, whether the sign-in worked or failed, lockouts, and changes to your password or access. We keep these for security, and to help you if you get stuck.",
                ]}
              />
              <p><strong className="font-semibold text-foreground">Cookies.</strong> One strictly necessary cookie per signed-in session. It is HttpOnly (page scripts cannot read it) and secure (sent only over HTTPS). A session ends after 30 minutes without use, and after 7 days at most. Meta KPI uses no advertising or third-party tracking cookies.</p>
              <p><strong className="font-semibold text-foreground">How you use the dashboard.</strong> We count sign-ins, active minutes, which dashboard tabs were opened, and downloads (PDF or Excel). These are counts only. They help WePix see whether the dashboard is useful to you, and offer help if it is not. We never record what you looked at inside a tab.</p>
              <p><strong className="font-semibold text-foreground">Emails we send.</strong> Your invite, password reset, password changed, authenticator reset and expiry reminder emails come from noreply@updates.wepix.in, sent through Resend. These emails have no tracking pixels and no link tracking.</p>
              <p><strong className="font-semibold text-foreground">Pausing and deleting a login.</strong> WePix can pause or delete a client login at any time. Deleting a login removes it, ends its sessions and deletes its recovery codes. Usage counts are kept for our reporting. You can ask us to delete your account at any time: email <Mailto subject="Delete my Meta KPI login" />.</p>
            </Section>

            {/* careers.wepix.in: facts from ~/wepix-careers (22 Nov 2026). Update here in the same release when they change. */}
            <Section id="careers" n={6} title="Careers site (careers.wepix.in)">
              <p>
                careers.wepix.in is where people apply for jobs at WePix, take our tests, record short video answers and book interviews. It runs on our own server.
              </p>

              <H3>6.1 What we collect when you apply</H3>
              <List
                items={[
                  "Your application: name, email, mobile number, city, the answers to the role's questions (such as notice period, current pay and links to your work) and the consent you sign.",
                  "Your test answers and scores, and a typing replay of written answers (how the text was typed, so a pasted answer can be seen).",
                  "During tests: when you leave the test tab, paste or copy text, or leave fullscreen.",
                  "Your self-interview video answers, recorded only after you press Start. Videos are kept in a private Google Shared Drive that only our hiring team can open.",
                  "Which link or ad brought you to the site (UTM tags, an ad click ID and the referring site), saved with your application so we know which job posts work.",
                  "Which careers pages you visit while signed in and for how long, and whether you open or click our hiring emails (sent through Resend). This helps our hiring team help you if you get stuck. It is never shown to other candidates and never sent to Meta, Google or Microsoft.",
                ]}
              />

              <H3>6.2 Why we use it</H3>
              <List
                items={[
                  "To review your application, run the tests and interviews, and decide. Basis: your consent and steps you asked us to take before a job offer.",
                  "AI may help score written and spoken answers. A person makes every hiring decision.",
                  "To send you hiring updates by email and on WhatsApp (WhatsApp Business, sent through our own n8n server), to the email and mobile number on your application.",
                ]}
              />

              <H3>6.3 Ads and analytics, only with your consent</H3>
              <p>
                On careers.wepix.in, nothing below loads until you tap Accept on the cookie banner. The "Cookie choice" link in the footer lets you change your answer at any time. These tools never load in the test room or while recording video answers.
              </p>
              <List
                items={[
                  "Meta Pixel and Meta Conversions API: measure our job ads. When you send an application, your email and mobile number are sent to Meta only as one-way hashes (scrambled codes), never as plain text.",
                  "Google Tag Manager and Google Analytics 4: count visits and see which pages help.",
                  "Microsoft Clarity: heatmaps and session replays of the public careers pages. Text typed into forms is hidden.",
                ]}
              />

              <H3>6.4 How long we keep it</H3>
              <List
                items={[
                  "Video answers are deleted 30 days after a \"not selected\" or withdrawn decision. If you are hired, they are kept with your staff record.",
                  "The rest of your application is kept up to 12 months after the decision, as listed in section 11.",
                ]}
              />

              <H3>6.5 Deleting your careers data</H3>
              <p>
                Write to <a href="mailto:careers@wepix.in?subject=Data%20deletion%20request" className="font-medium text-foreground underline underline-offset-4">careers@wepix.in</a> with the subject "Data deletion request" and the email you applied with. The steps in section 7 apply.
              </p>
            </Section>

            {/* Data deletion: Meta's "Data Deletion Instructions URL" points to /data-deletion; this is the short version. */}
            <Section id="data-deletion" n={7} title="Data deletion instructions">
              <p>You can ask us to delete your data at any time. The full steps are on our data deletion page. In short:</p>
              <List
                items={[
                  <>Email <Mailto subject="Data deletion request" /> with the subject "Data deletion request". Tell us your name, and the brand, Meta ad account ID or Shopify store address if your request is about Meta KPI.</>,
                  <>For job applications and careers.wepix.in, write to <a href="mailto:careers@wepix.in?subject=Data%20deletion%20request" className="font-medium text-foreground underline underline-offset-4">careers@wepix.in</a> with the email you applied with.</>,
                  "A Shopify store's data is deleted automatically when the store uninstalls \"WePix Meta KPI\".",
                  "We confirm by email within 7 days and complete the deletion within 30 days, except records the law requires us to keep.",
                ]}
              />
              <Link to="/data-deletion" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4">
                Read the full data deletion instructions <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Section>

            <Section id="client-data" n={8} title="Data we handle for client brands">
              <p>
                When we run ads, stores, CRMs or campaigns for a client brand, we may handle the brand's customer and lead data on the brand's instructions. In that case the brand is the data fiduciary (controller) and WePix is its data processor. We use that data only to deliver the agreed work, keep it confidential, and delete or return it when the work ends, as set out in our agreement with the brand. Customers of a client brand should send privacy requests to that brand first. We will help the brand respond.
              </p>
            </Section>

            <Section id="sharing" n={9} title="Who we share data with">
              <p>We share data only with service providers who help us run WePix, and only what each one needs:</p>
              <List
                items={[
                  "Hostinger: hosts the Meta KPI and careers.wepix.in servers and databases.",
                  "Vercel: hosts the www.wepix.in website.",
                  "Google: Meta KPI and hiring team sign-in, Google Sheets exports, Google Workspace tools, Google Tag Manager and Google Analytics, and the private Google Shared Drive that holds careers video answers.",
                  "Meta Platforms: the source of advertising data, the Meta Pixel and Conversions API on our websites, and WhatsApp Business for hiring updates.",
                  "Microsoft: Clarity heatmaps and session replays on our websites.",
                  "Resend: sends careers.wepix.in sign-in codes and hiring emails, and tells us if a hiring email was opened or clicked. It also sends Meta KPI client login emails, which are not tracked.",
                  "Cloudflare: the robot check (Turnstile) on careers.wepix.in sign-in and application forms.",
                  "Shopify: the source of store data for brands that install our app.",
                  "Anthropic and OpenRouter: the AI models behind Ask, as described in section 5.6.",
                  "GoHighLevel (LeadConnector): our forms, booking calendar, CRM and website chat.",
                  "FormSubmit: delivers messages from the contact form to our inbox.",
                  "Wistia: hosts videos on our website.",
                  "Zoho: our internal project, HR and accounting tools.",
                ]}
              />
              <p>
                We may also disclose data when Indian law, a court or a government authority requires it, to protect our rights or the safety of people, or as part of a merger or sale of the business, in which case this policy continues to apply to the data.
              </p>
            </Section>

            <Section id="transfers" n={10} title="Where data is stored">
              <p>
                Some of our service providers store data on servers outside India, including in the United States and Europe. When data leaves India we rely on providers that protect it to standards similar to this policy, and we do not transfer data to any country the Government of India has restricted under the DPDP Act.
              </p>
            </Section>

            <Section id="retention" n={11} title="How long we keep data">
              <p>We keep data only as long as we need it for the purpose it was collected for, or as the law requires.</p>
              <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {retention.map((r) => (
                  <div key={r.what} className="p-4 sm:grid sm:grid-cols-5 sm:gap-4 md:p-5">
                    <dt className="font-medium text-foreground sm:col-span-2">{r.what}</dt>
                    <dd className="mt-1 text-[0.9375rem] leading-relaxed text-foreground/85 sm:col-span-3 sm:mt-0">{r.keep}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section id="security" n={12} title="How we protect data">
              <List
                items={[
                  "All traffic to www.wepix.in, metakpi.wepix.in and careers.wepix.in is encrypted with HTTPS.",
                  "Meta KPI sign-in is limited to WePix Google accounts and to client staff WePix has invited. Client logins need a password and an authenticator app every time. Admin areas are limited to WePix administrators.",
                  "The Meta and Shopify tokens stay on our server and are never sent to a browser. Shopify tokens are encrypted at rest.",
                  "Meta KPI uses read-only permissions only, and stops calling Meta or Shopify well before their rate limits.",
                  "Team members get access only to what their work needs, and access is removed when someone leaves.",
                ]}
              />
              <p>No system is completely secure. If a breach affects your personal data, we will inform you and the Data Protection Board of India as the DPDP Act requires.</p>
            </Section>

            <Section id="rights" n={13} title="Your rights">
              <p>Under the DPDP Act, and the GDPR where it applies to you, you can:</p>
              <List
                items={[
                  "Ask what personal data we hold about you and how we use it.",
                  "Ask us to correct, complete or update it.",
                  "Ask us to delete it, unless the law requires us to keep it.",
                  "Withdraw your consent at any time. This does not affect what we did before you withdrew it.",
                  "Object to, or ask us to limit, how we use your data, and ask for a copy in a common electronic format (GDPR).",
                  "Nominate another person to exercise these rights for you in case of death or incapacity (DPDP Act).",
                  "Complain to us first, and then to the Data Protection Board of India, or to the data protection authority in your country.",
                ]}
              />
              <p>
                To use any of these rights, email <Mailto subject="Privacy request" />. We may ask you to confirm your identity. We reply within 30 days.
              </p>
            </Section>

            <Section id="children" n={14} title="Children">
              <p>
                Our website and services are meant for adults. We do not knowingly collect personal data from anyone under 18 without verifiable consent from a parent or guardian, and we do not track or target ads at children. If you believe a child has given us data, email us and we will delete it.
              </p>
            </Section>

            <Section id="cookies" n={15} title="Cookies">
              <p>
                We use cookies on www.wepix.in and careers.wepix.in, and Meta KPI uses sign-in cookies (for client logins, one strictly necessary session cookie, described in section 5.9). Our <Link to="/cookie" className="font-medium text-foreground underline underline-offset-4">cookie policy</Link> lists them and explains how to control them.
              </p>
            </Section>

            <Section id="changes" n={16} title="Changes to this policy">
              <p>
                We update this policy when our services or the law change, and always before Meta KPI or careers.wepix.in starts using a new kind of data. The date at the top shows the latest version. If a change is significant, we will tell affected clients by email.
              </p>
            </Section>

            <Section id="contact" n={17} title="Contact and grievance officer">
              <p>
                For any privacy question, request or complaint, contact our Grievance Officer: <strong className="font-semibold text-foreground">N Abdul Navas</strong>, Founder, WePix Digital Media LLP, 32, First Floor, Kurunji Nagar, Second Street, Sheriff Colony Extension, Tiruppur, Tamil Nadu 641604, India.
              </p>
              <ul className="space-y-3">
                <li>
                  <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Privacy request")}`} className="flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3 text-[0.9375rem] font-medium hover:border-foreground/30">
                    <Mail size={18} className="shrink-0 text-brand-text" aria-hidden="true" /> {EMAIL}
                  </a>
                </li>
              </ul>
              <p>We acknowledge complaints within 48 hours on working days and resolve them within 30 days.</p>
            </Section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
