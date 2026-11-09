/**
 * Meta Pixel 375036815099080 on www.wepix.in (Abdul, 9 Nov 2026). This is the "AbdulNavas Systeme.io Pixel",
 * the live pixel the WePix Official ad account runs on (vault: Knowledge/Meta Ads/WePix).
 *
 * Careful: that pixel drives live ads. Its custom conversion "Sales Call Booked" fires on a PageView whose URL
 * contains "thankyou", and the audience WPX-OPTIN-NOBOOK-90D is built from the standard Lead event. So the
 * website sends PageView as normal, but its own actions as CUSTOM events (WebsiteLead and so on), never the
 * standard Lead or Schedule events, so wepix.in leads don't mix into those ads' conversions and audiences.
 * No wepix.in URL contains "thankyou" (the masterclass page is /fashion/masterclass/thank-you).
 *
 * The pixel script loads after the page has loaded, when the browser is idle (at most 2 s) or on the first
 * tap or scroll, so the first screen stays fast; calls made before
 * then wait in Meta's own queue. Page views are sent on every route change (single-page app).
 * No personal data is passed to Meta from here: only form_name, item, method and the page path.
 */

export const META_PIXEL_ID = "375036815099080";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; push: unknown; loaded: boolean; version: string };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let started = false;

function fbq(...args: unknown[]) {
  window.fbq?.(...args);
}

export function startMetaPixel() {
  if (started || typeof window === "undefined") return;
  started = true;

  // Meta's standard base code, minus the script tag (added after load below).
  if (!window.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    } as Fbq;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    window.fbq = n;
    window._fbq = n;
  }
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");

  const inject = () => {
    if (document.querySelector('script[src*="connect.facebook.net"]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
  };
  // After load, when the browser is idle (at most 2 seconds), or on the first tap or scroll, whichever is first.
  const whenIdle = () => {
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(inject, { timeout: 2000 });
    else window.setTimeout(inject, 1000);
  };
  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
  const onFirstInput = () => {
    events.forEach((e) => window.removeEventListener(e, onFirstInput));
    window.setTimeout(inject, 300);
  };
  events.forEach((e) => window.addEventListener(e, onFirstInput, { once: true, passive: true }));
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}

let lastPath = typeof window !== "undefined" ? window.location.pathname : "";

/** Call on every route change. Skips the first page, which startMetaPixel already counted. */
export function metaPageView(path: string) {
  if (path === lastPath) return;
  lastPath = path;
  fbq("track", "PageView");
}

/** Website actions as custom events (see the note at the top on why not standard events). */
const CUSTOM: Record<string, string> = {
  generate_lead: "WebsiteLead",
  book_call_open: "WebsiteBookCallOpen",
  begin_checkout: "WebsiteCheckoutClick",
  contact_click: "WebsiteContactClick",
  masterclass_bar_click: "WebsiteMasterclassBarClick",
};

export function metaCustom(event: string, params: Record<string, string | number | undefined>) {
  const name = CUSTOM[event];
  if (!name) return;
  const clean: Record<string, string | number> = {};
  for (const k of ["form_name", "item", "method", "page_path"]) {
    const v = params[k];
    if (v !== undefined) clean[k] = v;
  }
  fbq("trackCustom", name, clean);
}
