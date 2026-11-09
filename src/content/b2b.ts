/**
 * B2B Growth Program and AI Agents facts. One place, so every B2B page says the same thing.
 *
 * Plan and Abdul's answers (9 Nov 2026): vault Knowledge/Website/Page Copy - Business.md.
 * Scope months 1 to 3 from the Value Textiles proposal (3-Month B2B Growth Execution Plan);
 * months 4 to 6 add LinkedIn and Meta lead-gen ads (Abdul). Price starts at ₹5L + GST for 6 months (Abdul, 9 Nov 2026).
 * No orders, leads or reply rates promised (DESIGN.md 10.3.1). The 30-day promise is on our own work.
 * No client names until written OK (Value Textiles, The Lotus International).
 */

export const B2B = {
  name: "B2B Growth Program",
  price: "₹5L + GST",
  /** Abdul: "price starts @ 5 lacs*". Shown with the footnote below wherever the price appears. */
  priceFrom: "Starts at ₹5L + GST*",
  priceNote: "*The final price depends on your scope: markets, buyer segments and how much content and outreach you need. Ad spend is extra.",
  months: 6,
  /** Abdul, 9 Nov 2026. Client condition is Claude's wording: CONFIRM. */
  promiseDays: 30,
  promiseLine:
    "Your website, LinkedIn and email sending setup go live within 30 days of getting your logo, factory photos, certifications and product details. If we miss that date, the next month's management is free.",
  /** Claude's assumption: CONFIRM with Abdul. */
  adSpendLine: "Ad spend for months 4 to 6 is paid by you, straight to LinkedIn and Meta.",
  proofLine: "Built from the system we run for textile manufacturers in Tirupur.",
} as const;

/**
 * "The market is changing" (Abdul, 9 Nov 2026, inspired by a China apparel factory owner's Instagram video:
 * buyers moving from container loads to small, fast orders; factories must study buyers' headaches).
 * Written in our own words: no quote, no name, no prediction stated as fact.
 */
/**
 * The cash-flow angle (Abdul, 9 Nov 2026): Tirupur factories chase 1 to 2 lakh-piece orders and wait
 * up to 180 days for payment; 1,000 to 5,000-piece buyers pay 50% or full upfront. "Cash flow is the
 * blood of a business." Stated as Abdul's experience of the industry, not as a guarantee.
 */
export const CASH_FLOW = {
  big: {
    label: "The big order",
    size: "1 to 2 lakh pieces",
    points: ["Thin margin on every piece", "Months of production before you ship", "Payment in 90 to 180 days", "One buyer holds most of your cash"],
  },
  small: {
    label: "The small order",
    size: "1,000 to 5,000 pieces",
    points: ["A higher price per piece for a short run", "Weeks of production, not months", "50% upfront, often the full amount", "Many buyers, so no single one can choke you"],
  },
  saying: "Cash flow is the blood of a business. When it gets stuck, even a big business can choke.",
};

export const MARKET_SHIFT = {
  heading: "Buyers order smaller and faster now. Most factories are still set up for container loads.",
  body: "New D2C and private-label brands want a small first order, quick samples and shipping to wherever they sell. They choose the factory that makes this easy, and that answers their worries before they even ask. Most factories still talk only about what they make, not about the buyer's headache.",
  asks: [
    { q: "Can you start small?", a: "A low first order, so a new brand can test before it commits." },
    { q: "How fast is a sample?", a: "Days, not months, with photos and updates along the way." },
    { q: "When will my order ship?", a: "A clear lead time, stated upfront, and kept." },
    { q: "Can you ship to my country?", a: "Export paperwork and shipping handled, wherever they sell." },
  ],
  close: "We put your answers to these upfront, on your website, LinkedIn and every email, so the buyers who need them find you first.",
};

export const B2B_PHASES = [
  {
    when: "Month 1",
    title: "Foundation",
    what: "Your B2B website (capabilities, MOQ, certifications, factory, export countries, enquiry form, catalogue download, WhatsApp), LinkedIn profile, and a weekly content system with AI video and images.",
    result: "Buyers who check you out find a factory they can trust.",
  },
  {
    when: "Month 2",
    title: "Lead engine",
    what: "Buyer lists by segment, separate sending domains set up and warmed so your main domain is never at risk, a 6-email sequence per segment, and one CRM pipeline from new lead to order.",
    result: "Outreach running safely, every reply in one place.",
  },
  {
    when: "Month 3",
    title: "Nurture",
    what: "Nurture emails, a weekly buyer newsletter, and follow-ups that trigger on what each buyer does: opened, clicked, replied, went quiet, downloaded the catalogue.",
    result: "Buyers hear from you every week, without your team chasing.",
  },
  {
    when: "Months 4 to 6",
    title: "Paid lead-gen ads",
    what: "LinkedIn and Meta lead-gen ads on top of the running system, aimed at the buyer segments that reply best, plus a monthly review with Abdul.",
    result: "More buyer conversations from the segments that already work.",
  },
];

export const B2B_DELIVERABLES = [
  { title: "B2B website", text: "Built for buyers on a phone: capabilities, MOQ, certifications, factory photos, enquiry form and WhatsApp." },
  { title: "LinkedIn authority", text: "Profile, banner and featured section set up for buyers, then posts every week." },
  { title: "AI content", text: "Founder voice, AI videos and product images, so content doesn't wait for a shoot." },
  { title: "Buyer lists", text: "Verified contacts by segment: corporate apparel buyers, D2C and private-label brands, importers." },
  { title: "Safe sending setup", text: "Separate domains with SPF, DKIM and DMARC, warmed before sending. Your main domain stays clean." },
  { title: "Email sequences", text: "Six emails per segment, each with one job: get a reply, a sample request or a call." },
  { title: "CRM pipeline", text: "Every enquiry from email, website, LinkedIn and WhatsApp in one place, from new lead to order." },
  { title: "Automation", text: "Follow-ups based on what each buyer does, so no warm lead goes cold." },
  { title: "Lead-gen ads", text: "LinkedIn and Meta ads from month 4, aimed at the segments that reply best." },
];

export const B2B_ROLES = [
  { who: "Abdul Navas", does: "Sets the plan, defines your buyers, reviews the copy and coaches your team every month." },
  { who: "WePix tech team", does: "Builds the website, sets up domains, lists, CRM and automation, makes the content and runs the ads." },
  { who: "Your team", does: "Shares factory details and photos, replies to buyers within a day, and handles samples and orders." },
];

export const B2B_FAQS = [
  { q: "What does it cost?", a: "It starts at ₹5L + GST for 6 months. The final price depends on your scope: markets, buyer segments and how much content and outreach you need. Ad spend for months 4 to 6 is paid by you, straight to LinkedIn and Meta." },
  { q: "Will my main email domain get blacklisted?", a: "No. Outreach goes from separate domains that we set up and warm up first. Your main domain is never used for cold email." },
  { q: "Is cold email allowed?", a: "We email business addresses about a business offer, with a clear way to opt out, and we keep volumes sensible. That is how B2B outreach stays legal and out of spam." },
  { q: "Do I need a website already?", a: "No. Month 1 builds one made for buyers. If you have one, we rebuild or improve it." },
  { q: "What do you need from us?", a: "Your logo, factory and product photos, certifications, MOQ, lead times and the countries you want to sell to. Plus someone who replies to buyers within a day." },
  { q: "Do you guarantee orders?", a: "No. Orders depend on your product, price, samples and how fast your team replies. We promise the system, built and running on the dates we agree." },
  { q: "Is this only for textile companies?", a: "No. It works for any manufacturer or exporter. Most of our B2B work so far is with textile manufacturers in Tirupur." },
  { q: "What is the 30-day promise?", a: "Your website, LinkedIn and email sending setup go live within 30 days of getting your logo, factory photos, certifications and product details. If we miss that date, the next month's management is free." },
];

/** AI Employees and custom agents (Abdul, 9 Nov 2026: both, price on the call). */
export const AI_EMPLOYEES = [
  {
    name: "Meta Ads Employee",
    for: "D2C brands",
    does: ["Checks your Meta ad account every morning", "Flags ads to kill and ads to scale, with the reason", "Writes a short morning brief for you and your team"],
    handsOff: "Budget changes stay with a human. It recommends, you approve.",
  },
  {
    name: "Lead Gen Employee",
    for: "B2B and export businesses",
    does: ["Finds buyers that match your profile", "Enriches and checks their contact details", "Sends polite follow-ups until a buyer replies or opts out"],
    handsOff: "Replies from interested buyers go straight to your sales person.",
  },
];

export const AI_AGENTS = [
  { name: "Buyer enquiry agent", where: "Website and WhatsApp", does: "Answers buyer questions on MOQ, fabrics, lead times and certifications, collects the requirement and passes it to your team." },
  { name: "Sampling and order follow-up", where: "WhatsApp and email", does: "Keeps buyers updated on sample and order status, and reminds your team when a step is late." },
  { name: "Lead qualifier", where: "Email, website and WhatsApp", does: "Asks the right questions, scores each lead, and sends only the serious ones to your sales person." },
  { name: "Internal knowledge agent", where: "Your team's chat", does: "Learns your SOPs and documents, so new team members get answers without waiting for someone senior." },
];

export const AI_FAQS = [
  { q: "What does an AI Employee or agent cost?", a: "It depends on the job, the tools it connects to and how many conversations it handles. We quote after a call, once we know what it needs to do." },
  { q: "Will it reply to customers on its own?", a: "Only for the questions you approve. Anything outside that, or anything about money, goes to a person on your team." },
  { q: "Which tools does it work with?", a: "WhatsApp, your website, email, Google Sheets, CRMs like Zoho and HubSpot, and Meta Ads. We confirm your exact setup on the call." },
  { q: "Do you build it on our data?", a: "Yes. It learns from your catalogue, SOPs and past answers. Your data stays yours." },
];
