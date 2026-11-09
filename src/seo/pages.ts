// Per-page SEO. One entry per route. Read by the app at runtime (RouteMeta) and by the
// build plugin, which writes a separate HTML file per page with these tags baked in.
// Rules: title under 60 characters, description under 155, no guarantees (see DESIGN.md 10 and 15).
// No "@/" imports in this file.

export interface PageMeta {
  title: string;
  description: string;
  image?: string;
  /** Keep out of search results and the sitemap. */
  noindex?: boolean;
  /** Point search engines at another URL that has the same content. */
  canonical?: string;
  /** The page's main first-screen image. The build tells phones to fetch it straight away. */
  heroImage?: string;
  /** Same, for a responsive image: the srcset and sizes the page's <img> uses. */
  heroImageSet?: { srcset: string; sizes: string };
}

const legal = "Policies and legal information for WePix Digital Media LLP.";

export const PAGES: Record<string, PageMeta> = {
  "/": {
    // Home v2, 9 Nov 2026: the headline text is the first-screen content (the work wall loads lazily), so no hero preload.
    title: "WePix | Growth team for fashion brands and factories",
    description:
      "From Tirupur since 2016: Shopify stores, content, Meta ads and AI ad videos for fashion and jewellery brands, B2B growth for factories, and an Academy.",
  },
  "/about": {
    title: "About WePix | Built in Tirupur since 2016",
    description:
      "How a failed kidswear brand became WePix: 100+ brands served, ₹10Cr+ in ad spend managed, HQ in Tirupur.",
  },
  "/people": {
    title: "Our People | The WePix team in Tirupur",
    description: "Meet the WePix team: founders, marketers, designers, editors and developers who do the work for every brand, from our Tirupur HQ.",
  },
  "/abdul": {
    title: "Abdul Navas, Founder | WePix",
    description: "Abdul Navas founded WePix Digital Media after learning marketing on his own kidswear brand in 2016. He leads growth, content and Meta ads.",
  },
  "/santhosh": {
    title: "Santhosh Ravichandran, Co-founder and CFO | WePix",
    description: "Santhosh Ravichandran is co-founder, CFO and principal consultant at WePix Digital Media. He runs finance control and advises brands on profit.",
  },
  "/handbook": {
    title: "Employee Handbook | How we work at WePix",
    description: "How we work at WePix: values, first day, tools, feedback, attendance and leave, conduct, growth, and the Clubhouse rewards.",
  },
  "/blog": {
    title: "Blog | WePix",
    description:
      "Daily notes and weekly news from WePix: ad insights, shoots, AI experiments and lessons from running real fashion and B2B brands.",
  },
  "/manifesto": {
    title: "Our Manifesto | 15 rules WePix lives by",
    description: "How WePix thinks, works, treats people and grows: 15 rules we live by on the road to a ₹1,000 crore company by 2035.",
  },
  "/careers": {
    title: "Careers at WePix | 4 roles open in Tirupur",
    description: "Open roles at WePix: Performance Marketer, Video Editor, Shopify Developer, Social Media Manager. ESOPs, paid leave, paid AI tools. Apply by email.",
  },
  "/perennial": {
    title: "Perennial | The principles we build by",
    description: "Fifteen principles we build by, from time and coordination to craft, high agency and resisting entropy.",
  },
  "/contact": {
    title: "Contact WePix | Book a call with us",
    description: "Book a 30-minute call, WhatsApp us or send a message. Fashion brands, manufacturers, Academy applicants and job seekers: pick your door.",
  },
  "/my-works": {
    title: "Our Work | 100+ online stores built by WePix",
    description: "100+ Shopify stores built for ethnic wear, kidswear and fashion brands, made for shoppers on their phones. See the builds.",
  },
  "/fashion": {
    title: "WePix Fashion | Growth for D2C fashion brands",
    description:
      "Shopify stores, product shoots, AI content and Meta ads for clothing and jewellery brands, built and run by the WePix team in Tirupur.",
    heroImage: "/fashion-hero-light.webp",
  },
  "/fashion/kickstarter": {
    title: "Kickstarter Program | Launch your fashion brand online",
    description:
      "3 months, from ₹3.5L + GST. We build your Shopify store, plan and edit your ad videos, run your Meta ads and report daily. Clothing and jewellery.",
  },
  "/fashion/scale": {
    title: "Scale Program | Grow your fashion brand past ₹20L a month",
    description:
      "6 months, from ₹5L + GST. For fashion brands selling ₹20L to ₹1Cr a month: Andromeda creative testing, Meta ads, funnels and weekly numbers. Mastermind ₹15L.",
  },
  "/fashion/masterclass": {
    title: "Fashion Brand Masterclass by Abdul Navas | Tamil, ₹299",
    description:
      "How to build a fashion brand from scratch: a 3-hour masterclass in Tamil. Brand system, ad structure, Andromeda update, templates and community. ₹299.",
  },
  "/fashion/masterclass/thank-you": {
    title: "You're in | Fashion Brand Masterclass",
    description: "Your join link is on its way to your email.",
    noindex: true,
  },
  "/ai-studio": {
    title: "WePix AI Studio | AI model photos and videos for fashion",
    description:
      "AI product photoshoots from ₹10,000 for 100 images, and AI ad videos from ₹50,000 for 10. For fashion and jewellery brands. No shoot needed.",
  },
  "/fashion/case-studies": {
    title: "Case Studies | Fashion brands we've grown",
    description:
      "Real fashion brands and their real numbers: Yazhili Collections at ₹43L+ a month, Le'moon Baby from ₹1L to ₹15L a month, and more.",
  },

  "/fashion/shopify": {
    title: "Shopify Store Build | For fashion and jewellery brands",
    description:
      "A Shopify store built for phones, with COD, UPI, shipping and Meta tracking set up. Live in 3 weeks. By WePix, an official Shopify Partner.",
  },

  "/fashion/book": {
    title: "Book a call with us | WePix Fashion",
    description:
      "30 minutes with our team. We look at your brand and tell you honestly which plan fits: Kickstarter, Scale, Mastermind, AI Studio or Shopify.",
  },

  "/academy": {
    title: "WePix AI Academy | 6 months of real agency work",
    description:
      "Six months of AI + Marketing, Design and Video Editing, or Development on real brand work at WePix, Tirupur. Stipend from month 3.",
  },
  "/academy/ai-marketing": {
    title: "AI + Marketing | WePix AI Academy",
    description:
      "Learn Meta ads, ad briefs and reporting on real D2C brand accounts in Tirupur. Six months in Tirupur, EMI available. 5 seats.",
  },
  "/academy/ai-design": {
    title: "AI + Design and Video Editing | WePix AI Academy",
    description:
      "Design ad creatives and cut reels for real brands with AI tools. Six months in Tirupur, EMI available. 5 seats.",
  },
  "/academy/ai-development": {
    title: "AI + Development (Software) | WePix AI Academy",
    description:
      "Build web apps, Shopify stores and internal tools with AI coding tools. Six months in Tirupur, EMI available. 5 seats.",
  },
  "/academy/apply": {
    title: "Apply | WePix AI Academy",
    description:
      "Apply for a seat at the WePix AI Academy: a 5-minute form, a 48-hour test task and a short interview. First intake early December 2026.",
  },
  "/fashion/kickstart-course": {
    title: "Kickstart Course | Start your fashion brand yourself",
    description:
      "The WePix playbook for starting a fashion brand on your own: 64 self-paced lessons, worksheets, templates and the Skool community. ₹79,999.",
  },
  "/academy/application-success": {
    title: "Application received | WePix AI Academy",
    description: "Your application has reached the WePix AI Academy.",
    noindex: true,
  },

  "/business": {
    title: "B2B Growth Program | For manufacturers and exporters",
    description:
      "A B2B website, LinkedIn, AI content, safe cold email and lead-gen ads that get buyers talking to your factory. 6 months, from ₹5L + GST.",
  },
  "/business/ai-agents": {
    title: "AI Employees and AI Agents | WePix B2B",
    description:
      "AI Employees and custom agents that answer buyer enquiries, follow up on samples and qualify leads, built on your own data. Quoted after a call.",
  },
  "/business/contact": {
    title: "Book a call with us | WePix B2B",
    description: "30 minutes with our team about your factory, your buyers and what's slowing new orders down. B2B Growth Program and AI agents.",
  },
  "/privacy": {
    title: "Privacy Policy | WePix Digital Media",
    description: "How WePix collects, uses, stores and deletes data on wepix.in and in Meta KPI (metakpi.wepix.in), including Meta and Shopify data.",
  },
  "/data-deletion": {
    title: "Data Deletion Instructions | WePix",
    description: "How to ask WePix to delete your data, and how a brand removes Meta KPI's access to its Meta ad account or Shopify store.",
  },
  "/terms": { title: "Terms of Service | WePix Digital Media", description: "The terms for using www.wepix.in and for working with WePix Digital Media LLP." },
  "/cookie": { title: "Cookie Policy | WePix", description: "The cookies used on www.wepix.in and metakpi.wepix.in, what each one does and how to control them." },
  "/legal": { title: "Legal Information | WePix Digital Media", description: legal },
};

export const DEFAULT_PAGE: PageMeta = PAGES["/"];
