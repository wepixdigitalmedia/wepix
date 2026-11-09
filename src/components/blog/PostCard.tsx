import { Link } from "react-router-dom";
import { POST_TYPES, formatPostDate, type PostMeta } from "@/content";
import { cn } from "@/lib/utils";

const today = new Date().toISOString().slice(0, 10);

export function PostStatus({ post }: { post: PostMeta }) {
  if (post.draft) return <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground">Draft, not live</span>;
  if (post.date > today) return <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground">Scheduled</span>;
  return null;
}

export function PostCover({ post, className }: { post: PostMeta; className?: string }) {
  if (post.cover) {
    return (
      <img
        src={post.cover}
        alt={post.coverAlt ?? ""}
        loading="lazy"
        decoding="async"
        width={1200}
        height={675}
        className={cn("h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]", className)}
      />
    );
  }
  // Branded fallback when a post has no cover yet (DESIGN.md: no stock photos).
  return (
    <div className={cn("flex h-full w-full flex-col justify-between bg-foreground p-5 text-background", className)}>
      <span className="font-display text-lg font-bold">
        WePix<span className="text-brand">.</span>
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.15em] opacity-70">{post.category}</span>
    </div>
  );
}

export function PostCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
        featured && "md:flex-row",
      )}
    >
      <div className={cn("aspect-video overflow-hidden border-b border-border", featured && "md:aspect-auto md:w-3/5 md:border-b-0 md:border-r")}>
        <PostCover post={post} />
      </div>
      <div className={cn("flex flex-1 flex-col p-5 md:p-6", featured && "md:justify-center md:p-10")}>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="font-semibold uppercase tracking-[0.12em] text-foreground">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{POST_TYPES[post.type]}</span>
          <PostStatus post={post} />
        </div>
        <h3 className={cn("font-display font-semibold leading-snug", featured ? "text-2xl md:text-3xl" : "text-lg")}>{post.title}</h3>
        <p className={cn("mt-2 text-sm text-muted-foreground", featured ? "md:text-base line-clamp-3" : "line-clamp-2")}>{post.excerpt}</p>
        <p className="mt-auto pt-4 text-xs text-muted-foreground">
          {formatPostDate(post.date)} · {post.readingMinutes} min read
        </p>
      </div>
    </Link>
  );
}
