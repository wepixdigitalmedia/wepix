/**
 * Offer facts used by the Kickstarter page (and later Home, Fashion, Scale).
 * One place, so the same number is the same everywhere (DESIGN.md 10.3.3).
 *
 * Every value here came from Abdul on 9 Nov 2026. Client results need written permission
 * from each brand before they go live (DESIGN.md 10.3.5).
 */

/** Client results: monthly sales before and after, as reported by each brand. Biggest first. "+" on every figure (Abdul, 9 Nov 2026). */
export const CLIENT_RESULTS = [
  { brand: "Yazhili Collections", before: "Orders through DMs", after: "₹43L+", note: "a month in sales" },
  { brand: "Le'moon Baby", before: "₹1L a month", after: "₹15L+", note: "a month in sales" },
  { brand: "Pearloze", before: "₹2,000 a month", after: "₹10L+", note: "a month in sales" },
  { brand: "Fitobee", before: "Orders on WhatsApp", after: "₹10L+", note: "a month online, automated on Shopify" },
] as const;

/** Company numbers (Abdul, 9 Nov 2026). Show with "as of" wherever they appear (DESIGN.md 10.3.2). */
export const COMPANY_STATS = {
  brandsServed: "100+",
  storesBuilt: "100+",
  adSpendManaged: "₹10Cr+",
  asOf: "Nov 2026",
  /** Tirupur is the HQ; Chennai and Bangalore are partnered co-working spaces (Abdul, 9 Nov 2026). */
  offices: ["Tirupur (HQ)", "Chennai (co-working)", "Bangalore (co-working)"],
} as const;

/** On-Time Launch Promise (service guarantee on our own work, DESIGN.md 10.3.1). */
export const LAUNCH_PROMISE = { storeLiveWeeks: 3, freeAdWeeks: 4 } as const;

/**
 * Monthly intake. The page works out the month itself (IST), so it resets on the 1st with no edit.
 * When a brand signs, set `month` to the current month ("YYYY-MM") and `onboarded` to the count.
 * If `month` is an old month, the page treats this month as fresh (all spots open).
 * `onboarded: null` hides the "spots left" count and shows only the cap.
 */
export type Intake = { perMonth: number; month: string; onboarded: number | null };

export const KICKSTARTER_INTAKE: Intake = { perMonth: 10, month: "2026-11", onboarded: null };

/** Mastermind: 2 new brands a month (Abdul, 9 Nov 2026). Same rules as above. */
export const MASTERMIND_INTAKE: Intake = { perMonth: 2, month: "2026-11", onboarded: null };

/** What Abdul does in Mastermind, on top of everything in Scale (Abdul, 9 Nov 2026). */
export const MASTERMIND = {
  months: 6,
  inPersonDaysPerMonth: 3,
  perks: [
    "3 days in person with Abdul, every month",
    "A weekly 1:1 online call with Abdul, booked when you need it",
    "Abdul plans your content and ads himself",
    "Abdul handles your tech setup himself",
  ],
} as const;

export type IntakeStatus = { perMonth: number; monthName: string; nextMonthName: string; left: number | null };

export function intakeStatus(intake: Intake = KICKSTARTER_INTAKE, now: Date = new Date()): IntakeStatus {
  const parts = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit" }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const ym = `${year}-${String(month).padStart(2, "0")}`;
  const name = (m: number) => new Date(Date.UTC(2000, m - 1, 15)).toLocaleString("en-IN", { month: "long", timeZone: "UTC" });
  const { perMonth, onboarded } = intake;
  const taken = intake.month === ym ? onboarded : 0;
  return {
    perMonth,
    monthName: name(month),
    nextMonthName: name((month % 12) + 1),
    left: taken === null ? null : Math.max(0, perMonth - taken),
  };
}

/**
 * Bonus prices. Monthly ones are Abdul's prices (₹5,000 and ₹20,000 a month, 9 Nov 2026), so a
 * longer programme shows a bigger value. The two playbooks are one-time values set for the page.
 */
export const BONUS_PRICES = {
  adAngleEngine: { monthly: 5000 },
  morningDashboard: { monthly: 20000 },
  andromedaPlaybook: { oneTime: 25000 },
  handoverPlaybook: { oneTime: 10000 },
} as const;

export type BonusKey = keyof typeof BONUS_PRICES;

/** Value of one bonus over a programme of `months`, with the basis shown beside it. */
export function bonusValue(key: BonusKey, months: number): { total: number; basis: string } {
  const p = BONUS_PRICES[key] as { monthly?: number; oneTime?: number };
  if (p.monthly) return { total: p.monthly * months, basis: `${rupees(p.monthly)} a month` };
  return { total: p.oneTime ?? 0, basis: "one-time" };
}

export function bonusTotal(keys: BonusKey[], months: number): number {
  return keys.reduce((sum, k) => sum + bonusValue(k, months).total, 0);
}

/** ₹1,10,000 style (Indian grouping, DESIGN.md 10.4). */
export function rupees(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}
