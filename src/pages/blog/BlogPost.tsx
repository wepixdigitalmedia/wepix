import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { BookingFormDialog } from "@/components/shared/BookingFormDialog";
import { PostCard, PostStatus } from "@/components/blog/PostCard";
import { CTAS, POST_TYPES, findPost, formatPostDate, loadPost, posts, type Post } from "@/content";
import NotFound from "@/pages/NotFound";

const CTA_COPY: Record<keyof typeof CTAS, { heading: string; text: string }> = {
  "strategy-call": {
    heading: "Want this for your brand?",
    text: "Book a call with us. We look at your brand, your numbers and the gaps, and tell you what we would do next.",
  },
  masterclass: { heading: "Go deeper in the masterclass", text: "Watch Abdul walk through the full system, step by step." },
  "ad-angles": {
    heading: "Get 10 ad angles for your brand",
    text: "Book a call and we will brainstorm ad angles for your products with our in-house tool.",
  },
  academy: {
    heading: "Learn by doing at WePix Academy",
    text: "AI + Marketing, AI + Design and AI + Development. Six months of real projects, with scholarship seats.",
  },
  "ai-studio": { heading: "See what AI Studio makes", text: "AI videos and images for jewellery and fashion brands." },
};

export default function BlogPost() {
  const { slug = "" } = useParams();
  const meta = findPost(slug);
  const [post, setPost] = useState<Post | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    setPost(undefined);
    loadPost(slug).then((p) => alive && setPost(p));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (!meta) return <NotFound />;

  const cta = CTAS[meta.cta];
  const copy = CTA_COPY[meta.cta];
  const more = posts.filter((p) => p.slug !== meta.slug).slice(0, 3);

  return (
    <Layout>
      <article>
        <header className="container max-w-3xl pt-10 md:pt-16">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft size={14} /> All posts
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-[0.12em] text-brand-text">{meta.category}</span>
            <span aria-hidden="true">·</span>
            <span>{POST_TYPES[meta.type]}</span>
            <PostStatus post={meta} />
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight md:text-5xl">{meta.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{meta.excerpt}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{meta.author}</span> · {formatPostDate(meta.date)} · {meta.readingMinutes} min read
          </p>
        </header>

        {meta.cover && (
          <div className="container mt-10 max-w-5xl">
            <img
              src={meta.cover}
              alt={meta.coverAlt ?? ""}
              width={1600}
              height={900}
              className="aspect-video w-full rounded-3xl border border-border object-cover"
            />
          </div>
        )}

        <div className="container mt-10 max-w-3xl">
          {post === undefined ? (
            <div className="space-y-3" aria-busy="true" aria-label="Loading post">
              {[100, 92, 96, 70].map((w) => (
                <div key={w} className="h-4 animate-pulse rounded bg-muted" style={{ width: `${w}%` }} />
              ))}
            </div>
          ) : post ? (
            <div
              className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-display prose-headings:tracking-tight prose-a:text-brand-text prose-a:underline-offset-4 prose-img:rounded-2xl prose-img:border prose-img:border-border"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          ) : (
            <p className="text-muted-foreground">This post could not be loaded.</p>
          )}
        </div>
      </article>

      <section className="container mt-14 max-w-3xl">
        <div className="rounded-3xl bg-foreground p-8 text-background md:p-10">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">{copy.heading}</h2>
          <p className="mt-3 max-w-xl opacity-75">{copy.text}</p>
          <div className="mt-6">
            {cta.kind === "booking" ? (
              <BookingFormDialog
                triggerLabel={cta.label}
                showArrow
                triggerSize="lg"
                triggerClassName="bg-brand text-brand-foreground hover:bg-brand-deep"
              />
            ) : (
              <Button asChild size="lg" className="gap-2 bg-brand text-brand-foreground hover:bg-brand-deep">
                <Link to={cta.href}>
                  {cta.label} <ArrowRight size={16} />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="container mt-16 pb-20 md:mt-24">
          <h2 className="mb-6 font-display text-2xl font-semibold">More from the blog</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </Layout>
  );
}
