import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { PostCard } from "@/components/blog/PostCard";
import { CATEGORIES, posts } from "@/content";
import { cn } from "@/lib/utils";

export default function BlogIndex() {
  const [params, setParams] = useSearchParams();
  const active = params.get("category");
  const usedCategories = useMemo(() => CATEGORIES.filter((c) => posts.some((p) => p.category === c)), []);
  const list = active ? posts.filter((p) => p.category === active) : posts;
  const [featured, ...rest] = list;

  return (
    <Layout>
      <section className="border-b border-border">
        <div className="container py-14 md:py-20 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Blog<span className="text-brand">.</span>
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold md:text-5xl">Daily notes and weekly news from WePix</h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            What we shipped, what worked in the ad accounts and what we learnt. Written by the team doing the work.
          </p>

          {usedCategories.length > 1 && (
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter posts by category">
              {[null, ...usedCategories].map((c) => (
                <button
                  key={c ?? "all"}
                  type="button"
                  role="tab"
                  aria-selected={active === c}
                  onClick={() => setParams(c ? { category: c } : {})}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition-colors",
                    active === c ? "border-foreground bg-foreground text-background" : "border-border hover:bg-muted",
                  )}
                >
                  {c ?? "All"}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          {!featured ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="font-display text-xl font-semibold">The first posts land this week.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Daily notes from Monday to Saturday and a roundup every Monday. Check back soon.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <PostCard post={featured} featured />
              {rest.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p) => (
                    <PostCard key={p.slug} post={p} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
