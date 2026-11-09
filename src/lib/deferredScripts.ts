/**
 * Third-party scripts that are useful but not needed for the first screen.
 * They load after the page has finished loading and the phone is idle, or on the
 * visitor's first tap or scroll, whichever comes first. This keeps the first screen fast
 * on slow mobile networks.
 */
const CHAT_WIDGET = {
  src: "https://widgets.leadconnectorhq.com/loader.js",
  attrs: {
    "data-resources-url": "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
    "data-widget-id": "69baaa3aedf12f7e851b2432",
  },
};

let started = false;

function inject() {
  if (started) return;
  started = true;
  const s = document.createElement("script");
  s.src = CHAT_WIDGET.src;
  s.async = true;
  for (const [k, v] of Object.entries(CHAT_WIDGET.attrs)) s.setAttribute(k, v);
  document.body.appendChild(s);
}

export function loadDeferredScripts() {
  if (typeof window === "undefined") return;
  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
  const onFirstInput = () => {
    events.forEach((e) => window.removeEventListener(e, onFirstInput));
    // Small delay so the tap itself is never slowed down.
    window.setTimeout(inject, 1500);
  };
  events.forEach((e) => window.addEventListener(e, onFirstInput, { once: true, passive: true }));

  const whenIdle = () => {
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(inject, { timeout: 8000 });
    else window.setTimeout(inject, 4000);
  };
  if (document.readyState === "complete") window.setTimeout(whenIdle, 3000);
  else window.addEventListener("load", () => window.setTimeout(whenIdle, 3000), { once: true });
}
