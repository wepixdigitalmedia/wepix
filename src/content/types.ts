// Shared, dependency-free content types and constants.
// Used by the browser app and by the build plugin (scripts/wepix-content.ts), so no "@/" imports here.

export const SITE_URL = "https://www.wepix.in";
export const SITE_NAME = "WePix";
export const DEFAULT_OG_IMAGE = "/og/wepix-default.jpg";

export const POST_TYPES = {
  daily: "Daily note",
  weekly: "Weekly roundup",
  playbook: "Playbook",
  "case-study": "Case study",
} as const;
export type PostType = keyof typeof POST_TYPES;

export const CATEGORIES = ["Fashion D2C", "Jewellery", "B2B", "AI Studio", "Academy", "Behind the scenes"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CTAS = {
  "strategy-call": { label: "Book a call with us", kind: "booking" },
  masterclass: { label: "Book the masterclass", kind: "link", href: "/fashion/masterclass" },
  "ad-angles": { label: "Get 10 ad angles for your brand", kind: "booking" },
  academy: { label: "Apply for a scholarship seat", kind: "link", href: "/academy" },
  "ai-studio": { label: "See AI Studio", kind: "link", href: "/ai-studio" },
} as const;
export type CtaKey = keyof typeof CTAS;

export interface PostMeta {
  slug: string;
  /** Source file path relative to the project root, e.g. /content/blog/2026-11-09-x.md */
  file: string;
  title: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  type: PostType;
  category: string;
  author: string;
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  cta: CtaKey;
  draft: boolean;
  readingMinutes: number;
  tags: string[];
}

export interface Post extends PostMeta {
  html: string;
}

export interface SiteNumber {
  key: string;
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  asOf: string;
  source: string;
  verified: boolean;
  publish: boolean;
}

export function formatNumber(n: Pick<SiteNumber, "prefix" | "value" | "suffix">): string {
  return `${n.prefix}${n.value}${n.suffix}`;
}

export function formatPostDate(date: string): string {
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
