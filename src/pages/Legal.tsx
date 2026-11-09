/**
 * Legal: /legal. Rewritten 9 Nov 2026 (old page in .audit/Legal.before.tsx).
 * Company details and how to reach us on legal matters. Places match Contact and the footer: Tirupur HQ, partnered
 * co-working spaces in Chennai and Bangalore (the old Dubai address was removed; Chennai is the Casagrand Amberly co-working space in Navalur, Abdul 9 Nov 2026).
 */
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Eyebrow } from "@/components/offer/OfferBlocks";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

const ADDRESS = "32, First Floor, Kurunji Nagar, Second Street, Sheriff Colony Extension, Tiruppur, Tamil Nadu 641604, India";

const company = [
  { label: "Legal name", value: "WePix Digital Media LLP" },
  { label: "Type", value: "Limited liability partnership, registered under the Limited Liability Partnership Act, 2008" },
  { label: "LLPIN", value: "ABZ-4015" },
  { label: "GSTIN", value: "33AAEFW3450A1ZP" },
  { label: "Registered office", value: ADDRESS },
  { label: "Group", value: "Part of Perennial Group (A Consortium)" },
];

const policies = [
  { to: "/privacy", title: "Privacy policy", text: "What data we collect on wepix.in and in Meta KPI, and how we use and protect it." },
  { to: "/data-deletion", title: "Data deletion instructions", text: "How to ask us to delete your data, and how a brand disconnects Meta KPI." },
  { to: "/terms", title: "Terms of service", text: "The terms for using our website and working with us." },
  { to: "/cookie", title: "Cookie policy", text: "The cookies we use and how to control them." },
];

const places = [
  { city: "Tirupur", note: "Head office (HQ), Sheriff Colony" },
  { city: "Chennai", note: "Partnered co-working space, Casagrand Amberly, Navalur" },
  { city: "Bangalore", note: "Partnered co-working space, HSR Layout" },
];

export default function Legal() {
  return (
    <Layout>
      <section className="border-b border-border">
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">Legal information</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Company details for WePix Digital Media LLP, our policies, and how to reach us on legal and privacy matters.
            </p>
          </div>
        </div>
      </section>

      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-10 md:space-y-12 lg:col-span-7">
            {/* Company details */}
            <section>
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">Company details</h2>
              <dl className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {company.map((c) => (
                  <div key={c.label} className="p-4 sm:grid sm:grid-cols-3 sm:gap-4 md:p-5">
                    <dt className="text-sm font-medium text-muted-foreground">{c.label}</dt>
                    <dd className="mt-1 break-words text-base leading-relaxed text-foreground sm:col-span-2 sm:mt-0">{c.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Policies */}
            <section className="border-t border-border pt-10 md:pt-12">
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">Our policies</h2>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {policies.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/30">
                      <span className="font-display text-lg font-semibold leading-snug">{p.title}</span>
                      <span className="mt-1.5 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.text}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold">
                        Read <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="min-w-0 space-y-10 lg:col-span-5">
            {/* Contact */}
            <section>
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">Legal contact</h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/85">
                For legal, privacy and partnership matters, write to us. Our Grievance Officer under India's data protection law is N Abdul Navas, Founder.
              </p>
              <ul className="mt-6 space-y-3">
                <li>
                  <a href="mailto:hello@wepix.in" className="flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3 text-[0.9375rem] font-medium hover:border-foreground/30">
                    <Mail size={18} className="shrink-0 text-brand-text" aria-hidden="true" /> hello@wepix.in
                  </a>
                </li>
                <li>
                  <a href="tel:+919342366970" className="flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3 text-[0.9375rem] font-medium hover:border-foreground/30">
                    <Phone size={18} className="shrink-0 text-brand-text" aria-hidden="true" /> +91 93423 66970
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
                Legal notices by post go to our registered office: {ADDRESS}.
              </p>
            </section>

            {/* Places */}
            <section className="border-t border-border pt-10 lg:border-t-0 lg:pt-0">
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">Where we work</h2>
              <ul className="mt-6 space-y-3">
                {places.map((p) => (
                  <li key={p.city} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                    <MapPin size={18} className="mt-1 shrink-0 text-brand-text" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-display text-lg font-semibold">{p.city}</p>
                      <p className="text-[0.9375rem] text-muted-foreground">{p.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
