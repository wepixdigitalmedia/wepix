#!/usr/bin/env node
/**
 * Phone check for every page: sideways overflow, small tap targets, text under 12 px,
 * form fields under 16 px (iPhone zooms in), oversized images and page weight.
 *
 *   npm run build && npx vite preview --port 4173      (in one terminal)
 *   npm run audit:mobile                                (in another)
 *   npm run audit:mobile -- http://localhost:4173 360   (another width)
 *   SHOTS=1 npm run audit:mobile                        (also saves first-screen screenshots)
 *
 * Results go to .audit/ (not committed). Needs Google Chrome installed.
 * Rules come from DESIGN.md section 13 (accessibility) and 14 (performance).
 */
import { chromium } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";
const BASE = process.argv[2] || "http://localhost:4173";
const W = Number(process.argv[3] || 375);
const OUT = path.join(process.cwd(), ".audit") + "/";
fs.mkdirSync(OUT, { recursive: true });
const ROUTES = "/ /about /people /abdul /santhosh /handbook /blog /manifesto /careers /perennial /contact /my-works /work/velaura /fashion /fashion/kickstarter /fashion/scale /fashion/kickstart-course /fashion/masterclass /ai-studio /fashion/case-studies /fashion/shopify /fashion/book /academy /academy/ai-marketing /academy/ai-design /academy/ai-development /academy/apply /academy/application-success /business /business/ai-agents /business/contact /privacy /terms /cookie /legal /data-deletion".split(" ");
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: { width: W, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
  userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
// block third-party so numbers are about our own site
await ctx.route(/googletagmanager|leadconnectorhq|wistia|fast\.wistia|google-analytics|facebook|linkedin/, (r) => r.abort());
const report = [];
for (const route of ROUTES) {
  if (only && !only.includes(route)) continue;
  const page = await ctx.newPage();
  let bytes = { js: 0, css: 0, img: 0, font: 0, other: 0 }; const bigImgs = [];
  page.on("response", async (res) => {
    try {
      const url = res.url(); if (!url.startsWith(BASE)) return;
      const s = await res.request().sizes(); const n = s.responseBodySize;
      const t = res.request().resourceType();
      const k = t === "script" ? "js" : t === "stylesheet" ? "css" : t === "image" ? "img" : t === "font" ? "font" : "other";
      bytes[k] += n; if (k === "img" && n > 150000) bigImgs.push(`${url.replace(BASE, "")} ${Math.round(n/1024)}KB`);
    } catch {}
  });
  const errors = []; page.on("pageerror", (e) => errors.push(String(e.message).slice(0, 160)));
  await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 }).catch((e) => errors.push("goto " + e.message.slice(0, 80)));
  await page.waitForTimeout(1200);
  // scroll through to trigger lazy content / scroll animations
  await page.evaluate(async () => { const h = document.body.scrollHeight; for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 400)); });
  await page.waitForLoadState("networkidle").catch(() => {});
  const data = await page.evaluate(() => {
    const vw = window.innerWidth;
    const path = (el) => { const p = []; let e = el; while (e && e !== document.body && p.length < 4) { let s = e.tagName.toLowerCase(); if (e.id) s += "#" + e.id; else if (typeof e.className === "string" && e.className.trim()) s += "." + e.className.trim().split(/\s+/).slice(0, 3).join("."); p.unshift(s); e = e.parentElement; } return p.join(" > "); };
    const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.05; };
    const clipped = (el) => { let e = el.parentElement; while (e && e !== document.body && e !== document.documentElement) { const cs = getComputedStyle(e); if (/(hidden|auto|scroll|clip)/.test(cs.overflowX)) return true; e = e.parentElement; } return false; };
    const overflow = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect(); if (!r.width) continue;
      if ((r.right > vw + 1 || r.left < -1) && !clipped(el) && getComputedStyle(el).position !== "fixed") overflow.push(`${path(el)} [${Math.round(r.left)}..${Math.round(r.right)}]`);
    }
    const small = [];
    for (const el of document.querySelectorAll("a[href], button, input, select, textarea, [role=button], [role=tab], summary")) {
      if (!visible(el)) continue; const r = el.getBoundingClientRect();
      const inline = getComputedStyle(el).display === "inline" && el.closest("p, li");
      if (inline) continue;
      // A link wrapping a full-size button: the button is the real tap area.
      const kid = el.querySelector("button, [role=button]"); if (kid) { const k = kid.getBoundingClientRect(); if (k.height >= 40 && k.width >= 40) continue; }
      // Words inside a sentence (translation tooltips) are exempt under WCAG 2.5.8.
      if (el.closest("p, h1, h2, h3, h4, li") && r.height >= 18 && el.tagName === "BUTTON" && el.textContent.trim().split(/\s+/).length <= 2 && getComputedStyle(el).display.startsWith("inline")) continue;
      if (r.height < 40 || r.width < 40) small.push(`${Math.round(r.width)}x${Math.round(r.height)} ${(el.innerText || el.getAttribute("aria-label") || el.tagName).trim().replace(/\s+/g, " ").slice(0, 40)} | ${path(el)}`);
    }
    const tiny = new Map();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) { const t = walker.currentNode; if (!t.textContent.trim()) continue; const el = t.parentElement; if (!visible(el)) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 12) { const k = `${fs}px "${t.textContent.trim().slice(0, 40)}"`; tiny.set(k, 1); } }
    const inputs = [...document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, select")].filter(visible).filter(el => parseFloat(getComputedStyle(el).fontSize) < 16).map(el => `${getComputedStyle(el).fontSize} ${el.name || el.placeholder || el.tagName}`);
    const imgs = [...document.images].filter(i => i.complete && i.naturalWidth && visible(i)).map(i => { const r = i.getBoundingClientRect(); return { src: i.currentSrc.replace(location.origin, ""), nat: i.naturalWidth, shown: Math.round(r.width), lazy: i.loading, dims: i.hasAttribute("width"), top: Math.round(r.top + scrollY) }; });
    const oversized = imgs.filter(i => i.nat > i.shown * 2 * 1.6 && i.nat > 900).map(i => `${i.src} nat ${i.nat}px shown ${i.shown}px`);
    const eagerBelow = imgs.filter(i => i.top > 1200 && i.lazy !== "lazy").length;
    const noDims = imgs.filter(i => !i.dims).length;
    return { docW: document.documentElement.scrollWidth, vw, height: document.body.scrollHeight, overflow: overflow.slice(0, 12), overflowCount: overflow.length, small: small.slice(0, 25), smallCount: small.length, tiny: [...tiny.keys()].slice(0, 15), tinyCount: tiny.size, inputs, oversized, eagerBelow, noDims, imgCount: imgs.length };
  });
  if (process.env.SHOTS) await page.screenshot({ path: `${OUT}shot${route.replace(/\//g, "_") || "_home"}.jpg`, type: "jpeg", quality: 55, fullPage: false });
  report.push({ route, kb: Object.fromEntries(Object.entries(bytes).map(([k, v]) => [k, Math.round(v / 1024)])), bigImgs, errors, ...data });
  await page.close();
  process.stdout.write(".");
}
await browser.close();
fs.writeFileSync(`${OUT}report-${W}.json`, JSON.stringify(report, null, 2));
console.log("\nroute | KB js/css/img/font | docW | overflow | small taps | tiny text | inputs<16 | oversized imgs | eager below | errors");
for (const r of report) console.log(`${r.route} | ${r.kb.js}/${r.kb.css}/${r.kb.img}/${r.kb.font} | ${r.docW} | ${r.overflowCount} | ${r.smallCount} | ${r.tinyCount} | ${r.inputs.length} | ${r.oversized.length} | ${r.eagerBelow}/${r.imgCount} | ${r.errors.length}`);
