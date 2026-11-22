/**
 * Contact: /contact. Rebuilt 9 Nov 2026 (old page in .audit/Contact.before.tsx).
 * Kept: the working FormSubmit message form to hello@wepix.in (move to a GHL form when its ID is ready,
 * DESIGN.md 7 Forms). Removed: jokes ("the fancy one", "first date"), two Google Maps iframes (heavy on phones;
 * replaced by "Open in Maps" links). Locations: Tirupur HQ, partnered co-working spaces in Chennai and Bangalore.
 * Hero word rotates brand / factory / business / career (Abdul).
 */
import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { BookCall, Eyebrow, H2, SECTION } from "@/components/offer/OfferBlocks";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ArrowRight, Factory, GraduationCap, Mail, MapPin, MessageCircle, Phone, Shirt, Users } from "lucide-react";
import { track } from "@/lib/track";

/**
 * Hero word that rotates (Abdul, 9 Nov 2026): brand, factory, business, career.
 * All words share one grid cell, so the line never changes width (no layout shift).
 * Reduced motion: stays on the first word. Screen readers get one plain sentence.
 */
const ROTATING = ["brand.", "factory.", "business.", "career."];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2200);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="inline-grid align-baseline text-brand-text" aria-hidden="true">
      {ROTATING.map((w, n) => (
        <span
          key={w}
          className={cn("col-start-1 row-start-1 transition-all duration-500 ease-out", n === i ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

const WHATSAPP = "https://wa.me/919342366970?text=" + encodeURIComponent("Hi WePix, I'd like to talk about my brand.");

const doors = [
  { icon: Shirt, title: "I run a fashion or jewellery brand", text: "Masterclass, Kickstart Course, Kickstarter, Scale, AI Studio or a Shopify store.", to: "/fashion/book", cta: "Book a fashion call" },
  { icon: Factory, title: "I run a factory or export business", text: "The B2B Growth Program and AI agents for manufacturers and exporters.", to: "/business/contact", cta: "Book a B2B call" },
  { icon: GraduationCap, title: "I want to learn and work with WePix", text: "Six months of real agency work at the WePix AI Academy.", to: "/academy/apply", cta: "Apply to the Academy" },
  { icon: Users, title: "I want a job at WePix", text: "See the open roles and apply online. Every step tests the real work.", to: "https://careers.wepix.in", cta: "See open roles" },
];

const places = [
  { city: "Tirupur", note: "Head office (HQ), Sheriff Colony", maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Sheriff Colony, Tirupur") },
  { city: "Chennai", note: "Partnered co-working space, Casagrand Amberly, Navalur", maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Casagrand Amberly, Navalur, Chennai") },
  { city: "Bangalore", note: "Partnered co-working space, HSR Layout", maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("HSR Layout, Bangalore") },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", brand: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{ type: "idle" | "success" | "error"; message: string }>({ type: "idle", message: "" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitState({ type: "idle", message: "" });
    try {
      const res = await fetch("https://formsubmit.co/ajax/hello@wepix.in", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New contact message from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          brand: formData.brand,
          message: formData.message,
        }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setSubmitState({ type: "success", message: "Message sent. We'll get back to you soon." });
      track("generate_lead", { form_name: "contact" });
      setFormData({ name: "", email: "", brand: "", message: "" });
    } catch {
      setSubmitState({ type: "error", message: "Couldn't send right now. Please email us at hello@wepix.in." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const set = (k: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setFormData((f) => ({ ...f, [k]: e.target.value }));

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_85%_0%,hsl(var(--brand)/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container py-12 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow>Contact us</Eyebrow>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
              <span className="sr-only">Let's talk about your brand, factory, business or career.</span>
              <span aria-hidden="true">Let's talk about your </span>
              <RotatingWord />
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Book a 30-minute call, message us on WhatsApp, or send a note below. A real person from the team replies.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BookCall className="w-full sm:w-auto" />
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[0.9375rem] font-medium transition-colors hover:bg-muted">
                <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Doors */}
      <section className={cn(SECTION, "border-t border-border py-12 md:py-16 lg:py-20")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>What do you need?</Eyebrow>
            <h2 className={H2}>Pick the door that fits you</h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {doors.map((d) => (
              <Link key={d.to} to={d.to} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30">
                <d.icon className="text-brand-text" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{d.title}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{d.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                  {d.cta} <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Message form + direct contact */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40 py-12 md:py-16 lg:py-20")}>
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Send a message</Eyebrow>
            <h2 className={H2}>Tell us about your brand</h2>
            <form onSubmit={onSubmit} className="mt-8 space-y-5 rounded-2xl border border-border bg-card p-5 md:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="c-name">Name</Label>
                  <Input id="c-name" required autoComplete="name" value={formData.name} onChange={set("name")} placeholder="Your name" className="h-12 text-base" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="c-email">Email</Label>
                  <Input id="c-email" type="email" required autoComplete="email" value={formData.email} onChange={set("email")} placeholder="you@yourbrand.com" className="h-12 text-base" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-brand">Brand or company</Label>
                <Input id="c-brand" autoComplete="organization" value={formData.brand} onChange={set("brand")} placeholder="Your brand's name" className="h-12 text-base" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-msg">Message</Label>
                <Textarea id="c-msg" required rows={5} value={formData.message} onChange={set("message")} placeholder="What do you sell, where do you sell it, and what do you need help with?" className="text-base" />
              </div>
              <button type="submit" disabled={isSubmitting} className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-colors hover:bg-foreground/90 disabled:opacity-60 sm:w-auto">
                {isSubmitting ? "Sending…" : "Send message"}
              </button>
              {submitState.type !== "idle" && (
                <p role="status" className={cn("text-sm", submitState.type === "success" ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400")}>
                  {submitState.message}
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-5">
            <Eyebrow>Reach us directly</Eyebrow>
            <h2 className={H2}>Phone, email, places</h2>
            <ul className="mt-8 space-y-3">
              <li>
                <a href="tel:+919342366970" className="flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3 text-[0.9375rem] font-medium hover:border-foreground/30">
                  <Phone size={18} className="shrink-0 text-brand-text" aria-hidden="true" /> +91 93423 66970
                </a>
              </li>
              <li>
                <a href="mailto:hello@wepix.in" className="flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3 text-[0.9375rem] font-medium hover:border-foreground/30">
                  <Mail size={18} className="shrink-0 text-brand-text" aria-hidden="true" /> hello@wepix.in
                </a>
              </li>
            </ul>
            <ul className="mt-6 space-y-3">
              {places.map((p) => (
                <li key={p.city} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-brand-text" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-semibold">{p.city}</p>
                    <p className="text-[0.9375rem] text-muted-foreground">{p.note}</p>
                    {p.maps && (
                      <a href={p.maps} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4">
                        Open in Maps <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
}
