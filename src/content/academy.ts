/**
 * WePix AI Academy facts. One place, so every Academy page says the same thing (DESIGN.md 10.3.3).
 *
 * Plan and Abdul's answers (9 Nov 2026): vault Knowledge/Website/Page Copy - Academy.md.
 * Fee model changed by Abdul on 9 Nov 2026 (later the same day): the programme is ₹1,00,000 + GST
 * (₹1,18,000 in all), EMI through the NBFC partner. Full scholarships only for exceptional applicants
 * who top the test, shown in small print so students feel they earned it. Paying and scholarship
 * students get the same programme (real work, stipend from month 3, full-time offer on merit).
 * Honesty: the fee is a real price paid by everyone without a scholarship. No guaranteed job or salary.
 * The programme agreement (fee, refund, stipend) is reviewed by a CA before the first offer letter.
 */

/** GHL application form (already used by the old AI course pages). The track goes in as PageVariable. */
export const APPLICATION_FORM_ID = "6oIw1hamfUjH27GAm0EJ";
export const applicationFormUrl = (trackName: string) =>
  `https://portal.wepix.in/widget/form/${APPLICATION_FORM_ID}?PageVariable=${encodeURIComponent(`AI Academy: ${trackName}`)}`;

/**
 * ₹500 application fee, refunded to everyone who submits the 48-hour test task (Abdul, 9 Nov 2026).
 * Abdul is creating the Razorpay page. Until `payUrl` is set, the pages say the team sends the link on WhatsApp.
 */
export const APPLICATION_FEE = { amount: "₹500", payUrl: null as string | null };

export const ACADEMY = {
  name: "WePix AI Academy",
  months: 6,
  seatsPerTrack: 5,
  firstIntake: "Early December 2026",
  /** For use mid-sentence. */
  firstIntakeInline: "early December 2026",
  /** Last day to apply for the first intake (IST). Set by Claude as a week before the intake: CONFIRM with Abdul. The "Closing soon" tag hides itself after it. */
  applicationsClose: "2026-11-30",
  where: "Tirupur office, Monday to Saturday",
  /** Q7: true per Abdul. Shown as the cost to us, not as a price. */
  fee: "₹1,00,000 + GST",
  feeTotal: "₹1,18,000",
  emiLine: "EMI available through our NBFC partner, subject to approval.",
  /** Small print only (Abdul): the scholarship is earned through the test, not applied for. */
  scholarshipLine:
    "Scholarships: full scholarships go to exceptional applicants who top the test task and interview. The number depends on the batch. There's no separate form: your test task is your application.",
  /**
   * Abdul, 9 Nov 2026: "Complete the course, start earning 25k+ in salary depending on skills at WePix itself".
   * Always tied to clearing the month-6 review and to skills. Never "guaranteed" (CCPA coaching-ad guidelines, 2024).
   * The offer letter must honour the ₹25,000 floor.
   */
  salaryFrom: "₹25,000",
  jobLine: "Finish the course, clear the month-6 review, and start earning at WePix itself: a full-time role from ₹25,000 a month, depending on your skills.",
  /** Q4: stipend from month 3. Amount not shown on the site. */
  stipendLine: "From month 3, once you start on client briefs, you get a monthly stipend.",
  feeLine: "₹500 application fee, refunded once you submit your test task, selected or not.",
  /** Abdul, 9 Nov 2026: Design and Video Editing are one track; a gaming laptop at minimum is mandatory for it; WePix arranges EMI through an NBFC, the student owns it. */
  laptopLine: "A gaming laptop is the minimum for the Design and Video Editing track. You must have one by day one.",
  laptopEmiLine: "No laptop yet? WePix can arrange one on EMI through an NBFC partner, subject to their approval. You pay the EMIs and the laptop is yours.",
} as const;

export type TrackSlug = "ai-marketing" | "ai-design" | "ai-development";

export type Track = {
  slug: TrackSlug;
  name: string;
  short: string;
  card: string;
  headline: string;
  accent: string;
  dream: string;
  outcomes: string[];
  months: { when: string; what: string }[];
  realWork: string[];
  tools: string[];
  roles: string[];
  testTask: string;
  /** Shown on the track page when the track needs the student's own laptop. */
  laptop?: string;
};

export const TRACKS: Track[] = [
  {
    slug: "ai-marketing",
    name: "AI + Marketing",
    short: "Marketing",
    card: "Plan and run Meta ads for real D2C brands, write the angles and briefs, and read the numbers every morning.",
    headline: "Learn AI + Marketing by working on real ad accounts,",
    accent: "with a senior checking every move.",
    dream: "Six months from writing your first ad brief to running campaigns for live fashion brands.",
    outcomes: [
      "Plan a Meta campaign for a D2C fashion brand",
      "Write ad angles, hooks and creative briefs that the design team can shoot",
      "Read a KPI dashboard and explain what changed and why",
      "Run a creative test and decide what to keep and what to kill",
      "Report results to a brand owner in plain English",
    ],
    months: [
      { when: "Month 1", what: "Meta Ads Manager, the Andromeda era and content targeting, our ads framework tool. Practice accounts only." },
      { when: "Month 2", what: "Shadow a media buyer. Write angles and briefs for live brands, every one reviewed." },
      { when: "Month 3", what: "Own small pieces: daily checks, creative test set-ups and reports on real accounts. Stipend starts." },
      { when: "Month 4", what: "Plan a campaign end to end with a senior. Learn when to scale and when to stop." },
      { when: "Month 5", what: "Look after part of a brand's ads under review. Build your own case study." },
      { when: "Month 6", what: "Final review and certificate. Clear it and start at WePix on ₹25,000+ a month, depending on your skills." },
    ],
    realWork: [
      "Ad angles and briefs for fashion and jewellery brands we run",
      "Daily KPI checks on our Meta KPI dashboard",
      "Creative test set-ups in Ads Manager, approved by a senior before launch",
      "Weekly reports for brand owners",
    ],
    tools: ["Meta Ads Manager", "Our Meta KPI dashboard", "Our ads framework tool", "ChatGPT and Claude", "GoHighLevel", "Shopify analytics"],
    roles: ["Performance marketing executive", "Meta ads executive", "Social media executive"],
    testTask:
      "Pick any Indian fashion brand. In 48 hours, write a one-page ad brief in English: who the buyer is, three ad angles, and how you would test them. Then record a 2-minute video explaining it.",
  },
  {
    slug: "ai-design",
    name: "AI + Design and Video Editing",
    short: "Design and Video Editing",
    card: "Design ad creatives and cut reels for real brands, with AI image and video tools in your daily kit.",
    headline: "Learn AI + Design and Video Editing by making ads that real brands run,",
    accent: "reviewed before they go live.",
    dream: "Six months from your first ad layout and first cut to a portfolio of creatives and reels that ran for real brands.",
    outcomes: [
      "Design static and carousel ads to a brief, in the brand's style",
      "Cut reels and ad edits from raw footage, with captions and sound",
      "Edit product photos and make AI product images and B-roll",
      "Deliver several versions of one ad for creative tests",
      "Take feedback and turn around revisions on deadline",
    ],
    months: [
      { when: "Month 1", what: "Design and editing basics for ads: Photoshop, Canva, Premiere Pro or CapCut, hooks and pacing, AI image and video tools. Practice briefs only." },
      { when: "Month 2", what: "Shadow a designer and an editor. Make variations, resizes and cut-downs for live campaigns, every one reviewed." },
      { when: "Month 3", what: "Own small creative sets and edits for real brands. Stipend starts." },
      { when: "Month 4", what: "Creative tests: one idea, many versions, in static and video. AI product shots with our AI Studio team." },
      { when: "Month 5", what: "Make a full creative batch for one brand, designs and reels, under review." },
      { when: "Month 6", what: "Final review and certificate. Clear it and start at WePix on ₹25,000+ a month, depending on your skills." },
    ],
    realWork: [
      "Static and carousel ads for live Meta campaigns",
      "Reels and ad edits for fashion and jewellery brands",
      "Versions of one ad for creative tests",
      "AI product images and B-roll with the AI Studio team",
    ],
    tools: ["Photoshop", "Canva", "Premiere Pro", "CapCut", "AI image tools", "AI video tools"],
    laptop: "Your own gaming laptop (the minimum for Photoshop, Premiere Pro and AI tools).",
    roles: ["Graphic designer", "Video editor", "Ad creative designer"],
    testTask:
      "We send you a short brief, product photos and raw footage. In 48 hours, design one static ad for Instagram and cut a 30-second reel with captions and music. Then write three lines on your choices.",
  },
  {
    slug: "ai-development",
    name: "AI + Development (Software)",
    short: "Development",
    card: "Build web apps, Shopify stores and internal tools with AI coding tools, the way our own tools were built.",
    headline: "Learn AI + Development by building tools a real team uses,",
    accent: "with code review on every change.",
    dream: "Six months from your first page to shipping features in tools and stores that people use every day.",
    outcomes: [
      "Build and ship a small web app with AI coding tools",
      "Set up and customise a Shopify store",
      "Connect forms, payments and automations",
      "Work with Git like a team: branches, reviews, clean commits",
      "Read existing code and fix bugs without breaking things",
    ],
    months: [
      { when: "Month 1", what: "Web basics, React, Git and AI coding tools. Small practice builds only." },
      { when: "Month 2", what: "Shadow on our internal tools and client stores. Small fixes, every one reviewed." },
      { when: "Month 3", what: "Own small features and Shopify tasks for real projects. Stipend starts." },
      { when: "Month 4", what: "Payments, forms and automations. Deploys with a senior." },
      { when: "Month 5", what: "Build one feature or store end to end, under code review." },
      { when: "Month 6", what: "Final review and certificate. Clear it and start at WePix on ₹25,000+ a month, depending on your skills." },
    ],
    realWork: [
      "Features and fixes in the tools our team uses daily",
      "Shopify store builds and changes for client brands",
      "Forms, payment links and automations",
      "Website pages like the one you're reading",
    ],
    tools: ["AI coding tools (Claude Code)", "React and TypeScript", "Shopify", "Git and GitHub", "Vercel"],
    roles: ["Junior web developer", "Shopify developer", "AI-assisted software developer"],
    testTask:
      "In 48 hours, build a one-page website for a made-up clothing brand with a working contact form, using any AI coding tool you like. Share the live link and the code, and record a 2-minute video walking us through it.",
  },
];

export const trackBySlug = (slug: string | null | undefined) => TRACKS.find((t) => t.slug === slug);

/** The six months, same for every track (from the 28 Oct 2026 mentor advice: phased, reviewed, a day-45 check). */
export const PROGRAMME_STEPS = [
  { when: "Weeks 1 and 2", what: "Lessons and practice only. Learn the tools and how WePix works." },
  { when: "Weeks 3 to 5", what: "Shadow a team member on live projects. Small tasks, every one reviewed." },
  { when: "Week 6 onward", what: "Own small pieces of real brand work. A senior reviews everything before it goes out." },
  { when: "Day 45", what: "First review: are you on track? Honest feedback, both ways." },
  { when: "Months 3 to 5", what: "Bigger work, a stipend, monthly reviews, and a portfolio of real work." },
  { when: "Month 6", what: "Final review and certificate. Clear it and start at WePix on ₹25,000+ a month, depending on your skills." },
];

/** How selection works. Step 2 mentions the fee; the link comes later if payUrl is null. */
export const SELECTION_STEPS = [
  { title: "Apply online", text: "Five minutes: your details, your track and why you want this." },
  {
    title: `Pay the ${APPLICATION_FEE.amount} fee`,
    text: "Refunded once you submit your test task, selected or not. It only keeps out people who won't do the task.",
  },
  { title: "Do the 48-hour test task", text: "A real piece of work for your track. This matters more than your marks or your CV." },
  { title: "Meet us", text: "A short interview. Selected students sign a written programme agreement before day one." },
];

export const ACADEMY_FAQS = [
  {
    q: "How much does it cost?",
    a: `₹1,00,000 + GST (₹1,18,000 in all) for the six months. EMI is available through our NBFC partner, subject to approval. The ${APPLICATION_FEE.amount} application fee is separate and refunded once you submit your test task, selected or not.`,
  },
  { q: "Do I get paid during the six months?", a: "From month 3, once you start on client briefs, you get a monthly stipend. The amount is in your programme agreement." },
  {
    q: "How much will I earn after the course?",
    a: "Clear the month-6 review and you're offered a full-time role at WePix from ₹25,000 a month. Stronger skills mean higher pay. Your monthly reviews tell you where you stand.",
  },
  {
    q: "Is a job guaranteed?",
    a: "No. Students who clear the month-6 review are offered a full-time role at WePix itself, from ₹25,000 a month depending on their skills. You'll know where you stand at every monthly review, so nothing at the end is a surprise.",
  },
  { q: "Do I need experience?", a: "No. You need clear English and the will to work hard." },
  {
    q: "Do I need my own laptop?",
    a: "For the Design and Video Editing track, yes: a gaming laptop is the minimum, and you must have it by day one. No laptop yet? WePix can arrange one on EMI through an NBFC partner, subject to their approval. You pay the EMIs and the laptop is yours.",
  },
  { q: "Where is it, and what are the timings?", a: "At the WePix office in Tirupur, Monday to Saturday, like the rest of the team. This is not an online course." },
  { q: "When does it start?", a: "The first intake starts in early December 2026. Applications are open now." },
  { q: "What if I leave midway?", a: "The certificate is only for students who finish all six months. The rest is in the programme agreement you read and sign before day one." },
  {
    q: "Are there scholarships?",
    a: "A few. Full scholarships go to exceptional applicants who top the test task and interview, and the number depends on the batch. You can't apply for one separately: your test task is your application.",
  },
  { q: "Can I apply for more than one track?", a: "Pick the one you want most. After your test task, we may suggest a different track if it suits you better." },
];

/** True until the last application day (IST). Drives the "Closing soon" tag, so the tag is never shown after applications close. */
export function applicationsClosingSoon(now: Date = new Date()): boolean {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now); // YYYY-MM-DD
  return today <= ACADEMY.applicationsClose;
}
