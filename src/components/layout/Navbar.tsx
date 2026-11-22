import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedLogo } from "@/components/shared/AnimatedLogo";
import { BookingFormDialog } from "@/components/shared/BookingFormDialog";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { applicationsClosingSoon } from "@/content/academy";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Fashion", href: "/fashion" },
  { label: "Academy", href: "/academy" },
  { label: "B2B", href: "/business" },
  { label: "Our Works", href: "/my-works" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "https://careers.wepix.in" },   // own site since 22 Nov 2026
  { label: "Contact", href: "/contact" },
];

/** Pages outside a section's URL that still belong to it. */
const SECTION_ALIASES: Record<string, string> = { "/ai-studio": "/fashion/ai-studio" };

const subNavs: Record<string, { label: string; href: string; badge?: string }[]> = {
  "/fashion": [
    { label: "Overview", href: "/fashion" },
    { label: "Masterclass", href: "/fashion/masterclass", badge: "Trending" },
    { label: "Kickstart Course", href: "/fashion/kickstart-course" },
    { label: "Kickstarter", href: "/fashion/kickstarter" },
    { label: "Scale", href: "/fashion/scale" },
    { label: "AI Studio", href: "/ai-studio" },
    { label: "Shopify", href: "/fashion/shopify" },
    { label: "Case Studies", href: "/fashion/case-studies" },
    { label: "Book a Call", href: "/fashion/book" },
  ],
  "/academy": [
    { label: "Overview", href: "/academy" },
    // "Closing soon" only until applications close (ACADEMY.applicationsClose), so it is never false.
    { label: "Apply now", href: "/academy/apply", badge: applicationsClosingSoon() ? "Closing soon" : undefined },
    { label: "AI + Marketing", href: "/academy/ai-marketing" },
    { label: "AI + Design and Video Editing", href: "/academy/ai-design" },
    { label: "AI + Development", href: "/academy/ai-development" },
  ],
  "/business": [
    { label: "Overview", href: "/business" },
    { label: "AI Agents", href: "/business/ai-agents" },
    { label: "Book a call", href: "/business/contact" },
  ],
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const subNavRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // /ai-studio lives at the top level but belongs to Fashion, so it shows the Fashion sub-menu.
  const sectionPath = SECTION_ALIASES[location.pathname] ?? location.pathname;
  const activeSection = Object.keys(subNavs).find((key) => sectionPath.startsWith(key));
  const subLinks = activeSection ? subNavs[activeSection] : null;

  // Close the phone menu on every page change, and stop the page behind it from scrolling.
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    // The announcement bar sits above the header. Bring the header to the top first, so the full-height
    // menu (and its Book a Call button) fits on screen.
    const navTop = navRef.current ? navRef.current.getBoundingClientRect().top + window.scrollY : 0;
    if (window.scrollY < navTop) window.scrollTo({ top: navTop, behavior: "instant" as ScrollBehavior });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [mobileOpen]);

  useEffect(() => {
    if (!subNavRef.current || window.innerWidth >= 768) return;
    const el = subNavRef.current;
    if (el.scrollWidth <= el.clientWidth) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Nudge the tabs once so visitors see they can swipe for more.
    const t1 = window.setTimeout(() => el.scrollTo({ left: 80, behavior: "smooth" }), 300);
    const t2 = window.setTimeout(() => el.scrollTo({ left: 0, behavior: "smooth" }), 800);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [activeSection]);

  return (
    <>
      <nav ref={navRef} className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center justify-between h-16 md:h-[4.5rem]">
          <AnimatedLogo />

          {/* Laptop and up. Tablets (768 to 1023px) use the menu: eight links and Book a Call do not fit there (9 Nov 2026). */}
          <div className="hidden lg:flex items-center gap-1">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "relative px-3 py-2 text-[0.8125rem] font-medium tracking-wide rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted",
                  // Active page: red underline, the header accent (Abdul, 9 Nov 2026).
                  (location.pathname === link.href || (link.href !== "/" && sectionPath.startsWith(link.href))) &&
                    "text-foreground bg-muted after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand"
                )}
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
            <BookingFormDialog triggerLabel="Book a Call" triggerSize="sm" triggerClassName="ml-2" />
          </div>

          {/* Mobile toggle */}
          <div className="flex lg:hidden items-center gap-1">
            <ThemeToggle />
            <button
              className="text-foreground w-11 h-11 -mr-2 flex items-center justify-center rounded-lg active:bg-muted"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu: full height, big rows, thumb-reach Book a Call at the bottom */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-4rem)] md:h-[calc(100dvh-4.5rem)] z-50 bg-background border-t border-border flex flex-col animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none"
          >
            <div className="flex-1 overflow-y-auto overscroll-contain px-2 py-2">
              {mainLinks.map((link) => {
                const active = location.pathname === link.href || (link.href !== "/" && sectionPath.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between min-h-[52px] px-4 rounded-xl text-[1.0625rem] font-medium text-muted-foreground active:bg-muted transition-colors",
                      active && "text-foreground bg-muted"
                    )}
                  >
                    {link.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />}
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <BookingFormDialog triggerLabel="Book a Call" triggerSize="lg" triggerClassName="w-full h-12 text-base" showArrow />
            </div>
          </div>
        )}
      </nav>

      {/* Context subnav */}
      {subLinks && (
        <div className="sticky top-16 md:top-[4.5rem] z-40 bg-background/80 backdrop-blur-lg border-b border-border">
          <div ref={subNavRef} className="container flex items-center gap-1 overflow-x-auto overscroll-x-contain py-1.5 md:py-2 scrollbar-hide">
            {subLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "px-3 py-1.5 min-h-10 md:min-h-0 inline-flex items-center text-[0.875rem] md:text-[0.8125rem] font-medium tracking-wide rounded-lg whitespace-nowrap transition-colors text-muted-foreground hover:text-foreground hover:bg-muted",
                  location.pathname === link.href && "bg-muted text-foreground"
                )}
              >
                {link.label}
                {link.badge && (
                  <span className="ml-1 rounded-full bg-brand px-1.5 text-xs font-semibold leading-4 text-brand-foreground">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
