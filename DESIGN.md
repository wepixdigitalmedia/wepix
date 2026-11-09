# WePix Brand Rule Book (DESIGN.md)

This file is the single source of truth for how WePix looks, sounds and behaves on wepix.in. Every page, blog post, component and AI-generated asset follows it. If code and this file disagree, this file wins and the code gets fixed.

Version 1.4, 9 Nov 2026. Owner: Abdul Navas. Change log at the bottom.

---

## 1. The brand in one line

**WePix builds and grows fashion, jewellery and B2B brands from Tirupur, with real systems, real numbers and AI that actually ships work.**

Personality: confident, specific, founder-led, hands-on. A senior operator talking to a business owner, not an agency trying to be funny.

---

## 2. Brand architecture and names

WePix Group is the parent. Write every name exactly as below.

| Brand / offer | Write it as | Never write |
|---|---|---|
| Parent | WePix, WePix Group | Wepix, WEPIX, We Pix, WePIX |
| Agency | WePix Digital Media | WePix Digital, WePix Media (except in the animated logo) |
| D2C programme, 3 months | Kickstarter Program | Kick Starter, Kickstart Program |
| D2C programme, 6 months | Scale Program | Scaling Program |
| B2B offer | B2B Growth Program | |
| AI service | WePix AI Studio (short: AI Studio) | WePixStudio, WePix Studio app |
| AI agents | AI Employees (for the Meta Ads and lead gen employees), AI Agents (for custom agents) | bots, chatbots |
| Academy | WePix Academy | |
| Academy tracks | AI + Marketing, AI + Design, AI + Development (Software) | A+ Marketing, AI+Marketing (no spaces) |
| Sourcing arm | WePix Sourcing | |
| Blanks brand | WeBlanks | We Blanks, Weblanks |
| Founders | Abdul Navas, Santhosh Ravichandran | Sandesh |

---

## 3. Logo

- The wordmark is **WePix.** in bold, with a full stop. In the site header the full stop is followed by the rotating vertical word (Fashion, Sourcing, Academy, Ai, Media, and so on) in medium weight.
- **The full stop is WePix Red.** It is the one permanent red mark in the brand. Everything else in the wordmark is Ink on light backgrounds and Paper on dark ones.
- Clear space around the wordmark: at least the height of the letter "W" on every side.
- Minimum size: 20 px tall on screen.
- Never stretch it, outline it, add shadows or gradients, or put it on a busy photo without a solid backing.
- The favicon and app icon must move from the old orange to red: a red full stop or a "W." on Black. (Open item, see section 17.)

---

## 4. Colour

### 4.1 Palette

Black and red on warm paper. Red is the accent, never the background of a whole section.

| Name | Hex | HSL (CSS variable value) | CSS variable | Use |
|---|---|---|---|---|
| WePix Red | #D82020 | 0 74% 49% | `--brand` | Primary CTA fill, the logo full stop, key numbers, links on light backgrounds |
| Red Deep | #A51818 | 0 75% 37% | `--brand-deep` | Hover and pressed state of red buttons, red text on tinted backgrounds |
| Red Bright | #F04444 | 0 85% 60% | `--brand-text` (dark mode) | Red text and icons on dark backgrounds only. Never as a button fill with white text. |
| Ink | #231D1A | 20 15% 12% | `--foreground` (light) | Body text, headings, primary black buttons in light mode |
| Black | #110F0E | 20 10% 6% | `--background` (dark) | Dark mode page background, dark hero sections |
| Paper | #FBFAF9 | 30 25% 98% | `--background` (light) | Light mode page background |
| Card | #FDFCFC / #191615 | 30 20% 99% / 20 8% 9% | `--card` | Cards and raised surfaces |
| Stone | #F2F0ED / #272321 | 30 15% 94% / 20 8% 14% | `--muted` | Tinted section backgrounds, chips |
| Slate | #736863 / #958C83 | 20 8% 42% / 30 8% 55% | `--muted-foreground` | Secondary text, captions, labels |
| Line | #E6E3E0 / #322D2A | 30 12% 89% / 20 8% 18% | `--border` | Borders and dividers |
| White | #FFFFFF | 0 0% 100% | `--brand-foreground` | Text on red buttons |

Values with a slash are light mode / dark mode.

### 4.2 Contrast (checked)

| Pair | Ratio | Allowed for |
|---|---|---|
| Ink on Paper | 15.9 : 1 | Everything |
| WePix Red on Paper | 4.9 : 1 | Text of any size, links, numbers |
| White on WePix Red | 5.1 : 1 | Button labels |
| Slate on Paper | about 5.2 : 1 | Secondary text |
| Red Bright on Black | 5.1 : 1 | Red text in dark mode |
| WePix Red on Black | 3.8 : 1 | Large text (24 px and up) and icons only |
| White on Red Bright | 3.7 : 1 | Not allowed. Dark mode red buttons stay WePix Red with white text. |

### 4.3 Colour rules

1. **90 / 8 / 2.** About 90% of any screen is Paper or Black, 8% is Ink or Slate text and lines, and at most 2% is red.
2. **One red button per screen.** It is the most important action on that screen ("Book a call with us", "Apply now"). Other buttons are Black (light mode) or Paper (dark mode), or outlined.
3. Red never fills a full section, a large card or a hero background.
4. No orange, no gradients from red to orange, no rainbow gradients. A gradient is allowed only from WePix Red to Red Deep, and only on headline text or a thin line.
5. Client brand colours appear only inside client work (screenshots, creatives). They never become UI colours.
6. Charts: Ink for the main series, WePix Red for the highlighted series, Slate for the rest.
7. Success and error states use the standard green and the destructive token, never WePix Red, so a red number always means "look here", not "something broke".

---

## 5. Typography

### 5.1 Typefaces

- **Brand typeface:** a geometric sans in the Century Gothic family of shapes: round O, open, clean, wide.
- **Today the code asks for Century Gothic**, which most phones and many Macs do not have, so visitors see the system font instead. The site must load a real web font. Recommended: **Outfit** (Google Fonts, free, variable weight 300 to 800) for headings and body, self-hosted. (Open item, see section 17.)
- Numbers use tabular figures in stats, tables and counters so they don't jump while animating.

### 5.2 Scale

| Role | Size (mobile / desktop) | Weight | Line height | Tracking |
|---|---|---|---|---|
| Display (home hero only) | 40 / 72 px | 700 | 1.05 | -0.03em |
| H1 | 32 / 56 px | 700 | 1.1 | -0.03em |
| H2 | 26 / 40 px | 600 | 1.15 | -0.02em |
| H3 | 20 / 24 px | 600 | 1.25 | -0.01em |
| Body large (lead paragraph) | 17 / 20 px | 400 | 1.6 | 0 |
| Body | 16 / 17 px | 400 | 1.65 | 0 |
| Small, captions | 13 / 14 px | 400 | 1.5 | 0 |
| Eyebrow label | 11 / 12 px | 600, UPPERCASE | 1.4 | 0.15em |
| Big stat number | 40 / 64 px | 700 | 1 | -0.03em |

### 5.3 Type rules

1. One H1 per page. It says what the page is, in plain words.
2. Sentence case for headings and buttons ("Book a call with us", not "Book A Call With Us"). Eyebrow labels are the only uppercase text.
3. Max line length 68 characters for body text.
4. Red text is for one emphasised phrase in a headline or a key number. Never a whole paragraph.
5. No italics for emphasis in UI. Use weight.

---

## 6. Layout and spacing

- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Nothing in between.
- Container: max 1280 px content width, side padding 16 px on phones, 24 px on tablets, 32 px on desktop.
- Section padding: 64 px top and bottom on phones, 96 px on tablets, 128 px on desktop.
- Grid: 4 columns on phones, 8 on tablets, 12 on desktop, 16 px / 24 px gutters.
- Radius: 8 px for inputs and chips, 12 px for buttons, 16 px for cards, 24 px for large media frames. Pills are fully rounded.
- Shadows: soft and low. One elevation for cards, one for overlays. No hard drop shadows.
- Every page works at 360 px wide with no sideways scroll.

### Standard page rhythm

1. Hero: one promise, one real photo or video, one red CTA.
2. Proof strip: 3 or 4 real numbers with an "as of" date.
3. What we do or what you get.
4. Real work: gallery, case study or before and after.
5. How it works: steps with real photos of the team doing it.
6. People: who will actually work on your brand.
7. FAQ.
8. Closing CTA.

---

## 7. Components

### Buttons

| Type | Light mode | Dark mode | When |
|---|---|---|---|
| Primary (red) | WePix Red fill, white text, Red Deep on hover | Same | The one main action on the screen |
| Secondary (black) | Ink fill, Paper text | Paper fill, Black text | Other important actions |
| Outline | 1 px Line border, Ink text | 1 px Line border, Paper text | Low-priority actions |
| Text link | Ink, underline on hover, arrow icon | Paper | Inside cards and lists |

- Height 44 px minimum (48 px on phones). Label 15 to 16 px, weight 500.
- Labels start with a verb and say what happens: "Book a call with us", "Watch the masterclass", "Get 10 ad angles". Never "Submit", "Click here", "Learn more" on its own.
- Arrow icon only on buttons that move to another page.

### Cards

- Card background, 1 px Line border, 16 px radius, 24 px padding.
- One idea per card: image, title, two lines of text, one link.
- Hover: lift 4 px at most. No red spotlight circle (removed 9 Nov 2026, Abdul). No colour flips.

### Badges and labels

- Stone background, Ink text, pill shape. Red badge only for "New" or "Limited seats".

### Forms

- All lead forms are GoHighLevel forms and carry the page name as the source tag.
- Labels above fields, 16 px text (stops phones zooming), clear error text below the field.

### Navigation

- Top bar: logo, Fashion, B2B, AI Studio, Academy, Work, About, and one red "Book a call" button.
- Sub-navigation shows the pages inside a section. The current page is Ink on Stone.
- Footer: all brands of WePix Group, contact, legal, social links. No dead links ever.

---

## 8. Imagery and photography

### 8.1 Real first

1. **Real photos of real people beat everything.** Team at work, shoot days, client meetings, the Tirupur office, Abdul and Santhosh teaching.
2. **No stock photos.** No generic laptops, handshakes or smiling models from photo sites.
3. **Every person shown works at WePix today or has given permission.** People who have left are removed within a week of their last day.
4. **Client work only with the client's written OK.** Keep the permission on file.
5. Show the work in motion: short screen recordings of the Meta KPI dashboard, the ads brainstorming tool and real (blurred where needed) ad accounts.

### 8.2 AI imagery

- AI images and videos are welcome, they are a service we sell.
- Every AI asset shown as client or demo work carries a small "Made with WePix AI Studio" label.
- AI is never used to fake team photos, office photos, testimonials or results.

### 8.3 Photo style

- Natural light, warm, honest. Slight contrast, no heavy filters.
- People in focus, mid-action rather than posed.
- Backgrounds kept clean. If a red object is in frame, let it be the accent.

### 8.4 Technical specs

| Use | Ratio | Max width | Format | Max file size |
|---|---|---|---|---|
| Hero image | 4:5 phone, 16:9 or 1:1 desktop | 1600 px | WebP (AVIF later) | 250 KB |
| Card image | 16:9 | 800 px | WebP | 120 KB |
| Gallery and portfolio | 3:4 or 4:5 | 1000 px | WebP | 150 KB |
| Blog cover and share image | 1200 x 630 | 1200 px | WebP plus a JPG copy for sharing | 200 KB |
| Team portrait | 4:5 | 800 px | WebP | 100 KB |
| Video loop | 9:16 or 16:9 | 1080 px | MP4 (H.264) plus WebM, muted, with a poster image | 3 MB |

- Every image has width and height set and is lazy-loaded below the fold.
- Alt text describes what is in the picture in one plain sentence. Decorative images get empty alt text.
- No light and dark copies of the same photo. One photo works in both modes.

### 8.5 Icons

- Lucide icons, 1.5 px stroke, 20 or 24 px, Ink or Slate. Red only for one highlighted icon.

---

## 9. Motion

Motion makes the site feel alive. It never slows it down or hides content.

### Approved React Bits components (in `src/components/reactbits/`)

| Component | Use it for | Limit |
|---|---|---|
| SplitText, BlurText | Hero headline and lead paragraph | Hero only |
| GradientText | One phrase in a hero headline, red to Red Deep only | One per page |
| ShinyText | Eyebrow label or badge | One per section |
| CountUp | Proof numbers | Proof strips only |
| AnimatedContent | Section and card reveals on scroll | Everywhere, gently |
| SpotlightCard | Not used. Abdul removed the hover red circle on 9 Nov 2026 | Do not add back |
| TiltedCard | One hero image or product shot | One per page |
| Magnet | Not used. CTA buttons have no motion (Abdul, 9 Nov 2026) | Do not add back |
| CircularGallery | Work galleries | Must not take over page scrolling |
| Threads | Hero background, Ink lines with a little red | Hero only, low opacity |
| ScrollReveal | One statement headline per page | One per page |

### Motion rules

1. One hero effect per page. Everything else is a calm reveal.
2. Durations: 200 to 400 ms for small UI, 600 to 900 ms for reveals, never more than 1.2 s.
3. Content is readable even if JavaScript or animation fails. Nothing starts invisible on phones.
4. Respect "reduce motion": no movement, just fades.
5. Phones get lighter motion: no cursor effects, no heavy canvas backgrounds below the fold.
6. Never hijack scrolling. Vertical scroll always moves the page.
7. Target 60 fps on a mid-range Android phone.

---

## 10. Voice and copy

### 10.1 How WePix sounds

- **Specific over clever.** "We shot 140 products for Velaura in 2 days" beats "We make your products look amazing".
- **Founder voice.** Short sentences. Plain words. Natural Indian English that a Tirupur brand owner and a Bengaluru founder both read easily.
- **Confident, not loud.** No hype words, no exclamation marks in headings.
- **A little wit is fine, once per page.** Filler jokes are not.

### 10.2 Words and phrases

| Use | Avoid |
|---|---|
| brand owner, founder, your team | Karen from HR, spreadsheet lovers, tire-kickers |
| store, shoot, ads, creatives, results | dope, lowkey, let's gooo, revolutionary concept |
| a call with us | free consultation, click here |
| programme length and price, stated plainly | "affordable", "best in class", "world class" |
| real numbers with a date | "yeah, really", "seriously", "trust us" |
| content targeting (the Andromeda era: Meta reads what the ad says) | "targeting is dead", "interest stacking" as a selling point |

### 10.3 Claims (non-negotiable)

1. **No outcome guarantees.** Never "guaranteed results", "you don't pay if it doesn't perform", "100% ROAS", or any promise on sales, ROAS, leads or revenue. Service guarantees on our own work and dates are allowed when the client's part is stated as the condition, for example the Kickstarter "On-Time Launch Promise" (store live by a set day, or free extra weeks of ad management). Added 9 Nov 2026 with Abdul's approval.
2. Every number has a source and an "as of" month. If we can't show where it came from, it doesn't go on the site.
3. The same number is the same everywhere. All site-wide numbers live in one file (see the content plan) and every page reads from it.
4. Targets are described as targets: "built for brands going from ₹20L to ₹1Cr", never "we will take you to ₹1Cr".
5. Client names, logos and results appear only with written permission.

### 10.4 Formatting

- Currency: ₹ symbol, Indian units. ₹50,000, ₹3.5L, ₹1Cr. Prices that attract GST say "+ GST".
- Durations in words for programmes: "3 months", "6 months".
- Dates: 8 Nov 2026.
- No em-dashes. Use a full stop, a comma or a colon.
- Use "and", not "&", in sentences.

### 10.5 CTAs by funnel

| Funnel | CTA text | Where |
|---|---|---|
| Direct appointment (DAF) | Book a call with us | Kickstarter, Scale, B2B, AI Studio, header |
| Masterclass | Watch the masterclass (AI Masterclass creatives: "Watch the video") | Fashion, Academy, blog |
| Lead magnet | Get 10 ad angles for your brand | Fashion, blog |
| Academy | Apply for a scholarship seat | Academy pages |
| AI Studio | See pricing / Book a call with us | AI Studio |

---

## 11. Proof and data rules

- Proof beats promises. Each service page shows at least: 3 real numbers, 1 named result, 6 real work samples, 1 real team photo.
- Screenshots of dashboards are real, with client names and money blurred unless approved.
- Testimonials are real, named and preferably on video. No anonymous quotes.
- Every case study answers: who the brand is, where they started, what we did, what changed, by when.

---

## 12. Blog and news style

| Format | Length | Cadence | Cover |
|---|---|---|---|
| Daily note | 150 to 300 words, 1 photo | Monday to Saturday | Real photo |
| Weekly roundup | 500 to 800 words | Every Monday | Branded cover template |
| Playbook | 1,500 to 2,500 words | 2 a month | Branded cover template |
| Case study | 800 to 1,500 words | Monthly | Real work |

- Titles: plain and specific, under 65 characters. No clickbait.
- Every post has a category (Fashion D2C, Jewellery, B2B, AI Studio, Academy, Behind the scenes), an author, a date, a cover with alt text, and one CTA at the end that fits the topic.
- Posts follow the same claim rules as the rest of the site.

---

## 13. Accessibility

- Text contrast at least 4.5 : 1 (3 : 1 for 24 px and larger).
- Visible focus ring: 2 px WePix Red outline with a 2 px offset.
- Tap targets at least 44 x 44 px (40 px tall is the floor for text links in lists). Primary buttons are 48 px tall on phones.
- No text smaller than 12 px, on any screen.
- Form fields are 16 px on phones, otherwise iPhones zoom in when someone taps them.
- Hover-only things (tooltips, reveals) must also open on tap.
- Every icon-only button has a label (for example, the menu button).
- Headings in order, one H1, landmarks for header, main and footer.

---

## 14. Performance budget

| Metric | Budget |
|---|---|
| Largest Contentful Paint on a 4G phone | under 2.5 s |
| Total page weight on first load | under 1.5 MB |
| Any single image | see section 8.4 |
| Layout shift | under 0.1 |
| JavaScript per route | under 250 KB gzipped beyond the shared app shell |

Heavy effects (canvas backgrounds, galleries) load only when they come into view.

### 14.1 Phones first

About 95% of visitors are on phones. Every change is checked at 360 and 375 px wide before it ships.

| Rule | How the site does it |
|---|---|
| Each page downloads only its own code | Pages are split (React.lazy in `src/App.tsx`). The build writes preload tags into each page's HTML so the phone fetches the page code at once. |
| No sideways scrolling, ever | `overflow-x: clip` on html and body as a safety net, and `npm run audit:mobile` must show 0 overflow. |
| Images are WebP and sized for the job | `npm run images:optimize` converts every PNG and JPG in `public/` and `src/assets/` and caps the width. Code points at the `.webp`. |
| First-screen image is fetched early | Set `heroImage` (or `heroImageSet`) for the page in `src/seo/pages.ts`, and give the `<img>` `fetchPriority="high"`, never `loading="lazy"`. |
| Videos load on tap | Use `VideoFacade` (poster and play button). Never put a Wistia or YouTube iframe in the first screen. |
| No WebGL or heavy effects on phones | `useLiteMotion()` swaps them for a still image or a swipe strip. The WebGL code is not even downloaded. |
| Hero text never waits for JavaScript | Hero entrance animations are off on phones and for reduced motion. |
| Third-party widgets wait | The chat widget loads after the page is ready or on the first tap or scroll (`src/lib/deferredScripts.ts`). |
| Nothing traps the thumb | Swipe areas use `touch-pan-y` so the page still scrolls up and down. |
| Popups fit the screen | Dialogs are full screen and scroll on phones, with a 44 px close button. |
| Safe areas | Fixed buttons and the menu respect the iPhone home bar (`env(safe-area-inset-bottom)`). |

How to check: build, run `npx vite preview --port 4173`, then `npm run audit:mobile` (add `SHOTS=1` for screenshots). Lighthouse mobile should score 85 or more on offer pages.

---

## 15. SEO basics on every page

- Unique title (under 60 characters) and description (under 155 characters).
- One H1, a share image, a canonical link.
- Pages and blog posts are pre-rendered so search engines see the real content.
- Structured data: Organization for WePix Group with each brand, Service on offer pages, Person on founder pages, Article on posts, FAQPage where there is an FAQ.

---

## 16. Do and don't

| Do | Don't |
|---|---|
| Real team, real office, real shoots | Stock photos, AI-faked team photos |
| One red button per screen | Red everywhere, orange anywhere |
| Numbers with a date and source | Numbers that differ between pages |
| Short, specific sentences | Filler jokes and slang |
| One hero effect, calm reveals | Animations that hide content or hijack scroll |
| Remove people who have left within a week | Old team members still listed |
| Compress every image before upload | 3 to 6 MB PNGs |

---

## 17. Open decisions

1. Web font: adopt Outfit (recommended), license Century Gothic as a web font, or pick another.
2. New favicon and app icon in red (red full stop or "W." on Black).
3. Red full stop in the "WePix." wordmark: approve.
4. Public name for the framework: MCS Framework or WPX V4 Method.

---

## 18. Change log

| Date | Version | Change |
|---|---|---|
| 8 Nov 2026 | 1.0 | First rule book. Brand moves from orange to black and red. Red set to #D82020, matched to the red already used in the WePix AI Studio and Kickstarter artwork. |
| 8 Nov 2026 | 1.2 | Booking CTA is "Book a call with us" (Abdul). |
| 8 Nov 2026 | 1.1 | Phones first (section 14.1). Minimum text 12 px, 16 px form fields, tap-to-open tooltips, 48 px primary buttons on phones. |
| 9 Nov 2026 | 1.3 | Claims rule 10.3.1 narrowed to "no outcome guarantees". Service guarantees on our own work and dates are allowed (Kickstarter On-Time Launch Promise). Abdul approved. |
| 9 Nov 2026 | 1.4 | No hover spotlight on cards and no magnet on CTA buttons (Abdul). "Content targeting" is the house term for the Andromeda era; the shared AndromedaEra block carries Meta's own numbers with sources. |
