/**
 * Site events for Google Tag Manager (GTM-KSM7CZH), so GA4 can count leads and key clicks (Abdul, 9 Nov 2026:
 * "GA4 + Clarity"). Every event is a plain dataLayer push; GTM forwards it to GA4 (and anything else Abdul adds).
 *
 * No personal data ever goes into an event: no names, emails, phone numbers or form answers.
 *
 * Events:
 *   generate_lead        a form was sent. form_name: book_call | academy_apply | contact
 *   book_call_open       the "Book a call" form was opened
 *   begin_checkout       a Razorpay payment link was clicked. item: masterclass | kickstart_course | academy_fee | other
 *   contact_click        a WhatsApp, phone or email link was clicked. method: whatsapp | phone | email
 *   masterclass_bar_click  the announcement bar above the header was clicked
 * Every event also carries page_path. The same events go to the Meta Pixel as custom events (see metaPixel.ts).
 *
 * GoHighLevel forms (portal.wepix.in) live in iframes, so we can't see their submit button. After a successful
 * submit, the GHL form posts ["set-sticky-contacts", ...] to the page (checked in GHL's form script,
 * 9 Nov 2026). We use that message only as the "sent" signal and never read its contents.
 */

import { metaCustom } from "./metaPixel";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const full = { page_path: window.location.pathname, ...params };
  window.dataLayer.push({ event, ...full });
  metaCustom(event, full);
}

const GHL_ORIGINS = /(^|\.)wepix\.in$|(^|\.)leadconnectorhq\.com$|(^|\.)msgsndr\.com$/;

/** Which of our forms an iframe is, from its title (set in BookingFormDialog and AcademyApply). */
function formNameFor(source: MessageEventSource | null): string {
  const frames = Array.from(document.querySelectorAll("iframe"));
  const frame = frames.find((f) => f.contentWindow === source);
  const title = frame?.getAttribute("title") ?? "";
  if (/application form/i.test(title)) return "academy_apply";
  if (/booking form/i.test(title)) return "book_call";
  return "other_form";
}

let started = false;
let lastLeadAt = 0;

export function startSiteTracking() {
  if (started || typeof window === "undefined") return;
  started = true;

  // GHL form submits
  window.addEventListener("message", (e) => {
    let host = "";
    try {
      host = new URL(e.origin).hostname;
    } catch {
      return;
    }
    if (!GHL_ORIGINS.test(host)) return;
    if (!Array.isArray(e.data) || e.data[0] !== "set-sticky-contacts") return;
    const now = Date.now();
    if (now - lastLeadAt < 5000) return; // one submit can post more than once
    lastLeadAt = now;
    track("generate_lead", { form_name: formNameFor(e.source) });
  });

  // Payment, WhatsApp, phone and email links, anywhere on the site
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (/^https?:\/\/(rzp\.io|pages\.razorpay\.com)\//i.test(href)) {
        const item = /masterclass/i.test(href) ? "masterclass" : /kickstart/i.test(href) ? "kickstart_course" : /academy|application|apply/i.test(href) ? "academy_fee" : "other";
        track("begin_checkout", { item, link_url: href });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|wa\.link)\//i.test(href)) {
        track("contact_click", { method: "whatsapp" });
      } else if (href.startsWith("tel:")) {
        track("contact_click", { method: "phone" });
      } else if (href.startsWith("mailto:")) {
        track("contact_click", { method: "email" });
      }
    },
    { capture: true, passive: true },
  );
}
