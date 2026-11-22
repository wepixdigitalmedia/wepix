/**
 * Cookie policy: /cookie. Rewritten 9 Nov 2026 (old page in .audit/CookiePolicy.before.tsx).
 * Lists what wepix.in actually loads (index.html: Google Tag Manager GTM-KSM7CZH; src/lib/deferredScripts.ts:
 * LeadConnector chat; Wistia videos on tap; theme choice in localStorage) and Meta KPI's own cookies
 * (~/metakpi src/server/auth.js: sid 14 days, oauth 10 minutes, gtok about 1 hour). Update when a tag is added in GTM.
 * Microsoft Clarity added 9 Nov 2026 (Abdul: "GA4 + Clarity", loaded through GTM).
 * Meta Pixel 375036815099080 loads from the site code (src/lib/metaPixel.ts), not GTM, since 9 Nov 2026.
 * careers.wepix.in added 22 Nov 2026 (~/wepix-careers: cand_sid and staff_sid 14 days, oauth 10 minutes, wpx_consent
 * 180 days; GTM, GA4, Meta Pixel and Clarity load only after Accept on its cookie banner).
 *
 * Not legal advice. A lawyer should review this text before it is relied on.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow } from "@/components/offer/OfferBlocks";

const UPDATED = "22 Nov 2026";
const EMAIL = "hello@wepix.in";

type Row = { name: string; by: string; purpose: string; lasts: string };

const groups: { title: string; note: string; rows: Row[] }[] = [
  {
    title: "Essential",
    note: "Needed for the site or Meta KPI to work. They cannot be switched off.",
    rows: [
      { name: "theme (browser storage)", by: "WePix", purpose: "Remembers whether you chose the light or dark look.", lasts: "Until you clear it" },
      { name: "sid", by: "Meta KPI", purpose: "Keeps a WePix team member signed in to metakpi.wepix.in.", lasts: "14 days" },
      { name: "oauth", by: "Meta KPI", purpose: "Protects the Google sign-in step from forgery.", lasts: "10 minutes" },
      { name: "gtok", by: "Meta KPI", purpose: "Holds the short-lived Google permission used to open an export in Google Sheets.", lasts: "About 1 hour" },
      { name: "mk.* (browser storage)", by: "Meta KPI", purpose: "Remembers screen choices, such as which brands the home screen shows.", lasts: "Until you clear it" },
      { name: "cand_sid", by: "careers.wepix.in", purpose: "Keeps a candidate signed in to their applications and tests.", lasts: "14 days" },
      { name: "staff_sid, oauth", by: "careers.wepix.in", purpose: "Keep a WePix hiring team member signed in, and protect the Google sign-in step.", lasts: "14 days, and 10 minutes" },
      { name: "wpx_consent", by: "careers.wepix.in", purpose: "Remembers whether you tapped Accept or No thanks on the cookie banner.", lasts: "180 days" },
      { name: "Turnstile", by: "Cloudflare", purpose: "The robot check on careers.wepix.in sign-in and application forms.", lasts: "For that visit" },
    ],
  },
  {
    title: "Analytics",
    note: "Help us understand which pages are useful and where people get stuck. Loaded through Google Tag Manager.",
    rows: [
      { name: "_ga, _ga_*", by: "Google Analytics", purpose: "Count visits and see how people move through the site, without telling us who you are.", lasts: "Up to 2 years" },
      { name: "_clck", by: "Microsoft Clarity", purpose: "Keeps a random ID for this browser, so Clarity can group your visits.", lasts: "1 year" },
      { name: "_clsk", by: "Microsoft Clarity", purpose: "Joins the pages of one visit into a single session for heatmaps and session replays.", lasts: "1 day" },
      { name: "CLID", by: "Microsoft Clarity", purpose: "Set on clarity.ms to recognise the same browser across sites that use Clarity.", lasts: "1 year" },
    ],
  },
  {
    title: "Marketing",
    note: "Measure our own ad campaigns and show our ads to people who visited the site.",
    rows: [
      { name: "_fbp, _fbc", by: "Meta Pixel", purpose: "Measure visits and sign-ups that come from our Facebook and Instagram ads.", lasts: "Up to 90 days" },
    ],
  },
  {
    title: "Chat, forms and video",
    note: "Set by tools we embed, only when they load or when you use them.",
    rows: [
      { name: "LeadConnector cookies", by: "GoHighLevel", purpose: "Run the website chat, booking calendar and forms, and link a form you send to your enquiry.", lasts: "Varies, see GoHighLevel's policy" },
      { name: "Wistia cookies", by: "Wistia", purpose: "Play videos and remember where you stopped. Set only after you tap play.", lasts: "Up to 1 year" },
    ],
  },
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-10 md:pt-12">
      <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}

export default function CookiePolicy() {
  return (
    <Layout>
      <section className="border-b border-border">
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">Cookie policy</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              The cookies and similar tools used on www.wepix.in, metakpi.wepix.in and careers.wepix.in, what each one does, and how to control them.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: {UPDATED}</p>
          </div>
        </div>
      </section>

      <div className="container max-w-3xl space-y-10 py-12 md:space-y-12 md:py-16">
        <section>
          <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">What cookies are</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">
            <p>
              Cookies are small text files a website saves on your device. Browser storage works in a similar way. Websites use them to remember your choices, keep you signed in and measure how pages are used. Some are set by us, and some by the services we use (third-party cookies).
            </p>
          </div>
        </section>

        <Block title="Cookies we use">
          <div className="space-y-8">
            {groups.map((g) => (
              <div key={g.title}>
                <h3 className="font-display text-lg font-semibold leading-snug text-foreground md:text-xl">{g.title}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted-foreground">{g.note}</p>
                <ul className="mt-4 space-y-3">
                  {g.rows.map((r) => (
                    <li key={r.name} className="rounded-xl border border-border bg-card p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <code className="break-all font-mono text-sm font-medium text-foreground">{r.name}</code>
                        <span className="text-sm text-muted-foreground">{r.by}</span>
                      </div>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-foreground/85">{r.purpose}</p>
                      <p className="mt-2 text-sm text-muted-foreground">Lasts: {r.lasts}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p>
            Meta KPI uses only the essential cookies listed above. It does not use analytics or advertising cookies.
          </p>
          <p>
            On careers.wepix.in, the analytics and marketing cookies above (Google Analytics, Microsoft Clarity and the Meta Pixel, loaded through Google Tag Manager) are set only after you tap Accept on the cookie banner. Tap "Cookie choice" in the footer of careers.wepix.in to change your answer. They are never used in the test room or while you record video answers.
          </p>
        </Block>

        <Block title="How to control cookies">
          <ul className="list-disc space-y-2 pl-5">
            <li>Most browsers let you block or delete cookies in their settings. Blocking essential cookies will stop parts of the site, and Meta KPI sign-in, from working.</li>
            <li>To stop Google Analytics on any site, you can install Google's Analytics opt-out browser add-on.</li>
            <li>To control the ads Meta shows you, use the Ad preferences section in your Facebook or Instagram settings.</li>
          </ul>
          <p>
            By continuing to use www.wepix.in, you agree to the analytics, marketing and embedded cookies described here. You can withdraw that consent at any time by deleting cookies and blocking them in your browser.
          </p>
        </Block>

        <Block title="More information">
          <p>
            How we handle the data these tools collect is explained in our <Link to="/privacy" className="font-medium text-foreground underline underline-offset-4">privacy policy</Link>. For questions about cookies, email{" "}
            <a href={`mailto:${EMAIL}`} className="font-medium text-foreground underline underline-offset-4">{EMAIL}</a>.
          </p>
        </Block>
      </div>
    </Layout>
  );
}
