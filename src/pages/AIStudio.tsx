/**
 * WePix AI Studio: /ai-studio (old /fashion/wepixstudio redirects here)
 *
 * Copy source: vault Knowledge/Website/Page Copy - AI Studio.md (v1, 9 Nov 2026). Built with what
 * we have (Abdul: "use the images already inside the site, start building"): Abdul's 6 AI videos
 * and the AI images that were already on the old studio page. Every CONFIRM line in the copy file
 * (turnaround, revisions, formats, GST, redo promise, shoot-cost comparison) is left off.
 *
 * Two services (Abdul): AI Video from ₹50,000 for 10 videos; AI Product Photoshoot from ₹10,000
 * for 20 products x 5 images. The old WePixStudio.App plans are retired.
 *
 * Speed (DESIGN.md 14.1): videos load nothing until tapped; laptops get one muted 0.76 MB hero loop,
 * phones get a still. Grid images are 480 px WebP; the full size opens only on tap.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  BookCall,
  ClosingBand,
  Eyebrow,
  FaqSection,
  H2,
  OfferHero,
  ProblemBlock,
  QuestionsSection,
  REVEAL,
  Reveal,
  SECTION,
  type Fact,
  type Question,
} from "@/components/offer/OfferBlocks";
import { useLiteMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { ArrowRight, Camera, Check, Clapperboard, Eye, Gem, Megaphone, Play, Sparkles, Upload, Wand2 } from "lucide-react";

type Tab = "All" | "Fashion" | "Jewellery";

/** Abdul's AI videos, 9 Nov 2026. No client names on the page until each brand says yes (DESIGN.md 10.3.5). */
const videos: { id: string; title: string; tab: Exclude<Tab, "All"> }[] = [
  { id: "tharunis-earring", title: "Earring close-ups", tab: "Jewellery" },
  { id: "tharunis-01", title: "Bridal jewellery set", tab: "Jewellery" },
  { id: "deepoo-idhalya", title: "Anarkali try-on", tab: "Fashion" },
  { id: "acid-wash", title: "Acid-wash tee, WeBlanks", tab: "Fashion" },
  { id: "polo-tees", title: "Polo tees launch, WeBlanks", tab: "Fashion" },
  { id: "ai-ad-video", title: "Kidswear ad", tab: "Fashion" },
];

type Kind = "All" | "Model shots" | "Product styling";

/** AI images already on the site (the old studio gallery). Cosmetics shots left out: this page is fashion and jewellery. */
const photos: { n: string; kind: Exclude<Kind, "All">; alt: string }[] = [
  { n: "5", kind: "Model shots", alt: "AI model shot: bride in an orange silk saree with gold jewellery" },
  { n: "2", kind: "Model shots", alt: "AI model shot: woman in a green and silver saree" },
  { n: "1", kind: "Model shots", alt: "AI model shot: girl in a black dress with a big white bow" },
  { n: "3", kind: "Product styling", alt: "AI product styling: brown saree folded on a wooden stool" },
  { n: "4", kind: "Model shots", alt: "AI model shot: woman in a red silk saree" },
  { n: "7", kind: "Model shots", alt: "AI model shot: woman in a striped saree at a temple" },
  { n: "10", kind: "Model shots", alt: "AI model shot: boy in a printed shirt and shorts" },
  { n: "11", kind: "Product styling", alt: "AI product styling: stack of silk sarees beside a lantern" },
  { n: "6", kind: "Model shots", alt: "AI model shot: two women in silk sarees" },
  { n: "8", kind: "Model shots", alt: "AI model shot: woman in a purple saree" },
  { n: "13", kind: "Model shots", alt: "AI model shot: girl in a floral dress" },
];

const facts: Fact[] = [
  { label: "Photos", value: "From ₹10,000 for 100 images" },
  { label: "Videos", value: "From ₹50,000 for 10 videos" },
  { label: "For", value: "Fashion and jewellery brands" },
  { label: "Team", value: "One team in Tirupur" },
];

const services = [
  {
    icon: Camera,
    name: "AI Product Photoshoot",
    price: "₹10,000",
    unit: "for 20 products x 5 images (100 images)",
    per: "Works out to ₹100 an image",
    items: ["Ultra-realistic model images", "Close-ups and detail shots", "For fashion and jewellery", "Ready for your store, catalogue and ads"],
  },
  {
    icon: Clapperboard,
    name: "AI Video",
    price: "₹50,000",
    unit: "for 10 videos",
    per: "Works out to ₹5,000 a video",
    items: ["AI ad videos for Reels and Meta ads", "Model, styling and setting matched to your brand", "For fashion and jewellery", "Ready to run as ads"],
  },
];

const questions: Question[] = [
  {
    q: "Will it look fake?",
    worries: [
      {
        icon: Eye,
        problem: "AI photos always look plastic.",
        fix: "Look at the work on this page. We use AI Studio visuals on our own store, weblanks.com, every day.",
      },
    ],
  },
  {
    q: "Will my product look exactly the same?",
    worries: [
      {
        icon: Gem,
        problem: "My print, colour or stones will change.",
        fix: "You approve every image and video before you use it. Nothing goes live without your yes.",
      },
    ],
  },
  {
    q: "Can I run these as Meta ads?",
    worries: [
      {
        icon: Megaphone,
        problem: "Meta won't allow AI images.",
        fix: "You can run them as ads. Meta may add a small \"AI info\" label to some ads.",
      },
    ],
  },
];

const steps = [
  { icon: Upload, title: "Send your products", text: "Clear photos of each product." },
  { icon: Sparkles, title: "Pick the look", text: "Model, pose, setting and background, matched to your brand." },
  { icon: Wand2, title: "We create", text: "Model images, close-ups, detail shots and ad videos." },
  { icon: Check, title: "You approve", text: "Review everything, then use it anywhere you sell." },
];

const uses = ["Shopify product pages", "Meta ads", "Instagram and Reels", "WhatsApp catalogue", "Lookbooks"];

const faqs = [
  { q: "What do I need to send?", a: "Clear photos of each product. We'll tell you exactly what we need on the call." },
  { q: "Will the product look exactly like mine?", a: "You approve every image and video before you use it, so nothing goes out that doesn't match your product." },
  { q: "Who owns the images and videos?", a: "You do, for your brand." },
  { q: "Can I run them as Meta ads?", a: "Yes. Meta may add a small \"AI info\" label to some ads." },
  { q: "Do you do jewellery?", a: "Yes: model shots, close-ups on skin, and detail shots of stones and finish." },
  { q: "Is this the old WePixStudio app?", a: "No. The app is retired. AI Studio is now a service: our team creates the images and videos for you." },
  { q: "What does it cost?", a: "AI product photos start at ₹10,000 for 20 products x 5 images. AI videos start at ₹50,000 for 10 videos. Bigger packs and custom quotes on the call." },
];

function TabButtons<T extends string>({ options, value, onChange, label }: { options: T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={cn(
            "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
            value === o ? "border-foreground bg-foreground text-background" : "border-border hover:bg-muted",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/** Cover image first; the MP4 loads only when tapped, then plays in place with sound. */
function VideoCard({ id, title, tab }: { id: string; title: string; tab: string }) {
  const [playing, setPlaying] = useState(false);
  const poster = `/ai-studio/posters/${id}.webp`;
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative aspect-[9/16] bg-black">
        {playing ? (
          <video
            src={`/ai-studio/videos/${id}.mp4`}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video: ${title}`}>
            <img
              src={`/ai-studio/posters/${id}-360.webp`}
              srcSet={`/ai-studio/posters/${id}-360.webp 360w, ${poster} 540w`}
              sizes="(min-width: 1024px) 16vw, (min-width: 768px) 30vw, 45vw"
              alt=""
              loading="lazy"
              decoding="async"
              width={360}
              height={640}
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
                <Play size={22} className="ml-0.5" fill="currentColor" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs">
        <span className="font-medium">{title}</span>
        <span className="shrink-0 text-muted-foreground">{tab}</span>
      </figcaption>
    </figure>
  );
}

export default function AIStudio() {
  const lite = useLiteMotion();
  const [videoTab, setVideoTab] = useState<Tab>("All");
  const [photoKind, setPhotoKind] = useState<Kind>("All");
  const [open, setOpen] = useState<(typeof photos)[number] | null>(null);
  const shownVideos = videos.filter((v) => videoTab === "All" || v.tab === videoTab);
  const shownPhotos = photos.filter((p) => photoKind === "All" || p.kind === photoKind);

  const heroVisual = (
    <div className="relative mx-auto w-full max-w-[260px] overflow-hidden rounded-[28px] border border-border bg-black shadow-xl sm:max-w-[300px] lg:max-w-[340px]">
      <div className="aspect-[9/16]">
        {lite ? (
          <img
            src="/ai-studio/posters/tharunis-earring.webp"
            alt="AI video still: gold and pearl earrings on a model"
            width={540}
            height={960}
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            src="/ai-studio/videos/hero-loop.mp4"
            poster="/ai-studio/posters/tharunis-earring.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="AI video: gold and pearl earrings on a model"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
        Made with WePix AI Studio
      </span>
    </div>
  );

  return (
    <Layout>
      <OfferHero
        lite={lite}
        tag="WePix AI Studio · for fashion and jewellery brands"
        headline="Ad videos and model photos."
        accent="Without the shoot."
        dream="Launch every new drop with fresh visuals, without booking a studio, a model or a photographer."
        lead="Send us your products. We create ultra-realistic model images, close-ups, detail shots and AI ad videos, ready for your store and your Meta ads."
        secondary={{ href: "#work", label: "See the work" }}
        underButtons="30 minutes. Bring a product or two and we'll show you what AI Studio can do with them."
        facts={facts}
        aside={heroVisual}
      />

      <ProblemBlock
        lite={lite}
        story="A model shoot means a studio, a photographer, a model, a stylist and a week of editing. By the time the photos arrive, the drop is already old."
        reframe="The product isn't the problem. The shoot is."
        causes={["Studio, model and photographer to book.", "Days of editing.", "Old visuals for a new drop."]}
      />

      {/* The work: the main proof (Hormozi: show beats tell) */}
      <section id="work" className={cn(SECTION, "scroll-mt-28 border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>The work</Eyebrow>
            <h2 className={H2}>Made with WePix AI Studio.</h2>
          </div>

          {/* Videos */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-xl font-semibold md:text-2xl">AI videos</h3>
            <TabButtons<Tab> options={["All", "Fashion", "Jewellery"]} value={videoTab} onChange={setVideoTab} label="Filter videos" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-6 lg:gap-4">
            {shownVideos.map((v) => (
              <VideoCard key={v.id} {...v} />
            ))}
          </div>

          {/* Before and after */}
          <div className="mt-16 md:mt-20">
            <h3 className="font-display text-xl font-semibold md:text-2xl">From a phone photo to a model shot</h3>
            <div className="mt-6 grid grid-cols-2 gap-3 md:max-w-3xl md:gap-6">
              <figure>
                <div className="overflow-hidden rounded-2xl border border-border bg-muted">
                  <img
                    src="/ai-studio/images/before-saree-480.webp"
                    alt="Before: a plain phone photo of a green saree laid flat"
                    width={480}
                    height={628}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Before:</span> the brand's phone photo
                </figcaption>
              </figure>
              <figure>
                <div className="overflow-hidden rounded-2xl border border-brand/40 bg-muted">
                  <img
                    src="/ai-studio/images/after-saree-480.webp"
                    alt="After: the same green saree on an AI model, outdoors"
                    width={480}
                    height={861}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] h-auto w-full object-cover object-[50%_35%]"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-brand-text">After:</span> made with AI Studio
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Photos */}
          <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mt-20">
            <h3 className="font-display text-xl font-semibold md:text-2xl">AI photos</h3>
            <TabButtons<Kind> options={["All", "Model shots", "Product styling"]} value={photoKind} onChange={setPhotoKind} label="Filter photos" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {shownPhotos.map((p) => (
              <button
                key={p.n}
                type="button"
                onClick={() => setOpen(p)}
                className="group block overflow-hidden rounded-2xl border border-border bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`Open larger: ${p.alt}`}
              >
                <img
                  src={`/ai-studio/images/${p.n}-480.webp`}
                  alt={p.alt}
                  width={480}
                  height={643}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
            ))}
          </div>

          <p className="mt-8 text-base leading-relaxed">
            We use AI Studio visuals on our own store too.{" "}
            <a
              href="https://weblanks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-brand-text underline underline-offset-4 md:min-h-0"
            >
              See them live on weblanks.com <ArrowRight size={14} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-xl p-2 sm:p-3">
          <DialogTitle className="sr-only">{open?.alt ?? "AI photo"}</DialogTitle>
          {open && (
            <img
              src={`/gallery/${open.n}.webp`}
              alt={open.alt}
              width={1080}
              height={1447}
              className="max-h-[85vh] w-full rounded-xl object-contain"
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Two services, with the price-per-unit anchor */}
      <section id="pricing" className={cn(SECTION, "scroll-mt-28 border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Two services</Eyebrow>
            <h2 className={H2}>Photos for your store. Videos for your ads.</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <div key={s.name} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                  <s.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{s.name}</h3>
                <ul className="mt-5 flex-1 space-y-3">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
                      <Check className="mt-1 shrink-0 text-brand-text" size={16} strokeWidth={2.75} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-sm text-muted-foreground">Starts at</p>
                  <p className="mt-1 font-display text-5xl font-semibold tracking-tight">{s.price}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.unit}</p>
                  <p className="mt-1 text-sm font-semibold text-brand-text">{s.per}</p>
                  <BookCall className="mt-6 w-full" />
                </div>
              </div>
            ))}
          </Reveal>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Bigger packs and custom quotes on the call.</p>
        </div>
      </section>

      <QuestionsSection lite={lite} questions={questions} id="questions" heading="The three questions brands ask about AI visuals" />

      {/* How it works */}
      <section className={cn(SECTION, "border-t border-border bg-muted/40")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className={H2}>Four steps, no studio.</h2>
          </div>
          <Reveal lite={lite} {...REVEAL} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {steps.map((st, i) => (
              <div key={st.title} className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background">
                    <st.icon size={18} aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{st.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{st.text}</p>
              </div>
            ))}
          </Reveal>

          <div className="mt-10">
            <h3 className="font-display text-lg font-semibold">Where you can use them</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {uses.map((u) => (
                <li key={u} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next step for growing brands (money model: images, then video, then a programme) */}
      <section className={cn(SECTION, "border-t border-border")}>
        <div className="container">
          <div className="max-w-2xl">
            <Eyebrow>Need ads too?</Eyebrow>
            <h2 className={H2}>Visuals are the start. Ads that sell are the next step.</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {[
              { to: "/fashion/kickstarter", name: "Kickstarter", text: "Launching online? We build your store, plan and edit your ad videos, and run your Meta ads for 3 months." },
              { to: "/fashion/scale", name: "Scale Program", text: "Selling ₹20L or more a month? We run creative testing, ads and funnels for 6 months." },
            ].map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30 md:p-8"
              >
                <h3 className="font-display text-xl font-semibold">{c.name}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{c.text}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                  See {c.name} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      <ClosingBand
        title="Your next drop deserves new visuals."
        accent="Not a new shoot."
        text="Book a 30-minute call with us. Bring a product or two and we'll show you what AI Studio can do with them."
      />
    </Layout>
  );
}
