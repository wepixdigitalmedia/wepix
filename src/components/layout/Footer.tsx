/**
 * Site footer. Redesigned 9 Nov 2026 (Abdul: "fix the footer in elegant"; old one in .audit/Footer.before.tsx).
 *
 * A calm black band on every page: the "WePix." wordmark with its red full stop, one honest line about
 * what we do, contact, three link columns, the three places we work from, a large faded wordmark as the
 * sign-off, and a thin bar with legal links and socials. No red button here, so the page keeps its one
 * red button per screen (DESIGN.md 7). Colours from DESIGN.md 4 (Black, Paper, Red Bright).
 */
import { Link } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, Phone, Youtube } from "lucide-react";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "What we do",
    links: [
      { label: "Fashion", href: "/fashion" },
      { label: "Kickstarter Program", href: "/fashion/kickstarter" },
      { label: "Scale Program", href: "/fashion/scale" },
      { label: "AI Studio", href: "/ai-studio" },
      { label: "B2B Growth Program", href: "/business" },
      { label: "AI Employees and Agents", href: "/business/ai-agents" },
      { label: "WePix AI Academy", href: "/academy" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Fashion Brand Masterclass", href: "/fashion/masterclass" },
      { label: "Kickstart Course", href: "/fashion/kickstart-course" },
      { label: "Case studies", href: "/fashion/case-studies" },
      { label: "Our work", href: "/my-works" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "People", href: "/people" },
      { label: "Careers", href: "https://careers.wepix.in" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Handbook", href: "/handbook" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const places = [
  { city: "Tirupur", note: "Head office, Sheriff Colony" },
  { city: "Chennai", note: "Partnered co-working space, Casagrand Amberly, Navalur" },
  { city: "Bangalore", note: "Partnered co-working space, HSR Layout" },
];

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookie" },
  { label: "Data deletion", href: "/data-deletion" },
  { label: "Legal", href: "/legal" },
];

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/wepixdigitalmedia/", label: "WePix on LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/wepixindia/", label: "WePix on Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/@wepix", label: "WePix on YouTube" },
  { icon: Facebook, href: "https://www.facebook.com/wepixindia/", label: "WePix on Facebook" },
];

const link = "transition-colors hover:text-[#FBFAF9] focus-visible:text-[#FBFAF9]";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#110F0E] text-[#FBFAF9]">
      {/* A soft red glow in one corner, nothing more */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,hsl(0_74%_49%/0.16),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container relative pt-14 md:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex min-h-11 items-center font-display text-3xl font-bold tracking-tight" aria-label="WePix home">
              WePix<span className="text-[#F04444]">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-[#FBFAF9]/65">
              We build and grow fashion, jewellery and B2B brands from Tirupur, with real systems, real numbers and AI that ships work.
            </p>
            <ul className="mt-6 space-y-1 text-[0.9375rem]">
              <li>
                <a href="mailto:hello@wepix.in" className={`inline-flex min-h-11 items-center gap-3 text-[#FBFAF9]/80 ${link}`}>
                  <Mail size={16} className="text-[#FBFAF9]/50" aria-hidden="true" />
                  hello@wepix.in
                </a>
              </li>
              <li>
                <a href="tel:+919342366970" className={`inline-flex min-h-11 items-center gap-3 text-[#FBFAF9]/80 ${link}`}>
                  <Phone size={16} className="text-[#FBFAF9]/50" aria-hidden="true" />
                  +91 93423 66970
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="group mt-4 inline-flex min-h-11 items-center gap-2 border-b border-[#FBFAF9]/25 text-[0.9375rem] font-medium transition-colors hover:border-[#F04444]"
            >
              Book a call with us
              <ArrowUpRight size={16} className="text-[#F04444] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Links */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#FBFAF9]/60">{c.title}</h2>
                <ul className="mt-4">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link to={l.href} className={`inline-flex min-h-10 min-w-11 items-center text-[0.9375rem] leading-snug text-[#FBFAF9]/75 ${link}`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Where we work */}
        <ul className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 md:mt-16">
          {places.map((p) => (
            <li key={p.city}>
              <p className="flex items-center gap-2 font-display text-base font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F04444]" aria-hidden="true" />
                {p.city}
              </p>
              <p className="mt-1 pl-3.5 text-sm leading-relaxed text-[#FBFAF9]/55">{p.note}</p>
            </li>
          ))}
        </ul>

        {/* Sign-off: the wordmark, large and faded */}
        <p
          className="pointer-events-none mt-12 select-none whitespace-nowrap bg-gradient-to-b from-white/[0.14] to-white/[0.01] bg-clip-text font-display text-[27vw] font-bold leading-[0.8] tracking-tighter text-transparent lg:text-[17rem] xl:text-[20rem]"
          aria-hidden="true"
        >
          WePix<span className="bg-none text-[#F04444]/70">.</span>
        </p>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container flex flex-col gap-4 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:flex-row md:items-center md:justify-between">
          <p className="text-xs leading-relaxed text-[#FBFAF9]/50">
            &copy; {new Date().getFullYear()} WePix Digital Media LLP, India ·{" "}
            <Link to="/perennial" className={`underline-offset-4 hover:underline ${link}`}>
              Perennial Group
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {legal.map((l) => (
              <Link key={l.href} to={l.href} className={`inline-flex min-h-11 min-w-11 items-center text-xs text-[#FBFAF9]/50 ${link}`}>
                {l.label}
              </Link>
            ))}
          </div>
          <div className="-ml-3 flex items-center md:ml-0 md:-mr-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[#FBFAF9]/60 transition-colors hover:bg-white/10 hover:text-[#FBFAF9]"
              >
                <s.icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
