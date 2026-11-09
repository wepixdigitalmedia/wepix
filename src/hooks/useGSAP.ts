/**
 * Entrance animations for the site, without the GSAP library.
 *
 * Keeps the same small API the pages already use (useGSAP, gsap.fromTo with scrollTrigger,
 * heroReveal, scrollFadeIn, animateCounter), but runs on the browser's own Web Animations API
 * and IntersectionObserver. That removes about 45 KB of JavaScript from almost every page.
 *
 * Phone rules (DESIGN.md section 9): hero text is shown at once on phones and for reduced motion,
 * so the first screen never waits on JavaScript. Scroll fades stay, short and compositor-only.
 */
import { useEffect, useRef } from "react";

type Target = Element | null | undefined | NodeListOf<Element> | HTMLCollection | Element[];
interface Vars {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
  scrollTrigger?: { trigger?: Element | null; start?: string; toggleActions?: string };
}

const EASES: Record<string, string> = {
  "power1.out": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  "power2.out": "cubic-bezier(0.5, 1, 0.89, 1)",
  "power3.out": "cubic-bezier(0.33, 1, 0.68, 1)",
  "power4.out": "cubic-bezier(0.25, 1, 0.5, 1)",
};

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isPhone = () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

function toArray(t: Target): HTMLElement[] {
  if (!t) return [];
  if (t instanceof Element) return [t as HTMLElement];
  return Array.from(t as ArrayLike<Element>) as HTMLElement[];
}

function transformOf(v: Vars) {
  const parts: string[] = [];
  if (v.x || v.y) parts.push(`translate3d(${v.x ?? 0}px, ${v.y ?? 0}px, 0)`);
  if (v.scale !== undefined) parts.push(`scale(${v.scale})`);
  return parts.join(" ") || "none";
}

function showNow(els: HTMLElement[], to: Vars) {
  for (const el of els) {
    if (to.opacity !== undefined) el.style.opacity = String(to.opacity);
    el.style.transform = "";
  }
}

/** Collects cleanups for the running useGSAP effect so unmounting stops observers and animations. */
let activeCleanups: (() => void)[] | null = null;
function onCleanup(fn: () => void) {
  activeCleanups?.push(fn);
}

function play(els: HTMLElement[], from: Vars, to: Vars, baseDelay = 0) {
  const duration = (to.duration ?? 0.6) * 1000;
  const stagger = (to.stagger ?? 0) * 1000;
  const easing = EASES[to.ease ?? "power3.out"] ?? EASES["power3.out"];
  els.forEach((el, i) => {
    const anim = el.animate(
      [
        { opacity: from.opacity ?? 1, transform: transformOf(from) },
        { opacity: to.opacity ?? 1, transform: transformOf(to) },
      ],
      { duration, delay: baseDelay + (to.delay ?? 0) * 1000 + i * stagger, easing, fill: "both" },
    );
    anim.onfinish = () => {
      showNow([el], to);
      anim.cancel();
    };
    onCleanup(() => anim.cancel());
  });
}

/** "top 85%" means: start when the element's top passes 85% down the screen. */
function rootMarginFor(start = "top 85%") {
  const pct = Number(start.match(/(\d+)%/)?.[1] ?? 85);
  return `0px 0px -${100 - pct}% 0px`;
}

function fromTo(targets: Target, from: Vars, to: Vars) {
  const els = toArray(targets);
  if (!els.length) return;
  if (reducedMotion() || typeof IntersectionObserver === "undefined") return showNow(els, to);

  const trigger = (to.scrollTrigger?.trigger as HTMLElement | null) ?? els[0];
  if (!to.scrollTrigger || !trigger) return play(els, from, to);

  // Hold the starting state until the trigger scrolls into view.
  for (const el of els) {
    if (from.opacity !== undefined) el.style.opacity = String(from.opacity);
    el.style.transform = transformOf(from) === "none" ? "" : transformOf(from);
  }
  const pct = Number(to.scrollTrigger.start?.match(/(\d+)%/)?.[1] ?? 85) / 100;
  const io = new IntersectionObserver(
    (entries) => {
      const e = entries[0];
      if (e.isIntersecting || e.boundingClientRect.top < window.innerHeight * pct) {
        io.disconnect();
        play(els, from, to);
      }
    },
    { rootMargin: rootMarginFor(to.scrollTrigger.start) },
  );
  io.observe(trigger);
  onCleanup(() => io.disconnect());
}

export const gsap = { fromTo };

/**
 * Runs the page's entrance animations once the container is mounted, and cleans up on unmount.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useGSAP(callback: (container: HTMLElement) => void, deps: any[] = []) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cleanups: (() => void)[] = [];
    activeCleanups = cleanups;
    try {
      callback(containerRef.current);
    } finally {
      activeCleanups = null;
    }
    return () => cleanups.forEach((fn) => fn());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}

/**
 * Scroll-triggered fade-in-up for multiple elements.
 */
export function scrollFadeIn(selector: string, container: HTMLElement, options?: { stagger?: number; y?: number; delay?: number; duration?: number }) {
  const elements = container.querySelectorAll(selector);
  if (!elements.length) return;
  fromTo(
    elements,
    { opacity: 0, y: options?.y ?? 30 },
    {
      opacity: 1,
      y: 0,
      duration: options?.duration ?? 0.7,
      stagger: options?.stagger ?? 0.1,
      delay: options?.delay ?? 0,
      ease: "power3.out",
      scrollTrigger: { trigger: elements[0], start: "top 85%" },
    },
  );
}

/**
 * Hero text reveal: tag, title, description, then buttons.
 * On phones and for reduced motion the hero is shown at once, so the first screen paints immediately.
 */
export function heroReveal(container: HTMLElement) {
  const section = container.querySelector(".gsap-hero-section") || container;
  const groups: [string, Vars, Vars, number][] = [
    [".gsap-hero-tag", { opacity: 0, y: -15 }, { opacity: 1, y: 0, duration: 0.5, ease: "power4.out" }, 0],
    [".gsap-hero-title", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" }, -0.2],
    [".gsap-hero-desc", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power4.out" }, -0.4],
    [".gsap-hero-cta", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power4.out" }, -0.2],
  ];
  const instant = reducedMotion() || isPhone();
  let cursor = 0; // seconds, like a GSAP timeline with "-=" offsets
  for (const [sel, from, to, overlap] of groups) {
    const els = toArray(section.querySelectorAll(sel));
    if (!els.length) continue;
    if (instant) { showNow(els, to); continue; }
    const start = Math.max(0, cursor + (cursor ? overlap : 0));
    play(els, from, to, start * 1000);
    cursor = start + (to.duration ?? 0.6) + (els.length - 1) * (to.stagger ?? 0);
  }
}

/**
 * Count up to a number when it scrolls into view.
 */
export function animateCounter(el: HTMLElement, end: number, prefix = "", suffix = "", duration = 2) {
  const done = () => { el.textContent = `${prefix}${end}${suffix}`; };
  if (reducedMotion() || typeof IntersectionObserver === "undefined") return done();
  let raf = 0;
  const io = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / (duration * 1000));
      const eased = 1 - (1 - p) * (1 - p);
      el.textContent = `${prefix}${Math.floor(end * eased)}${suffix}`;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }, { rootMargin: "0px 0px -20% 0px" });
  io.observe(el);
  onCleanup(() => { io.disconnect(); cancelAnimationFrame(raf); });
}
