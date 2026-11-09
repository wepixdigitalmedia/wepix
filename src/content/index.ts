import { posts as allPosts, numbers as allNumbers } from "virtual:wepix-content";
import { formatNumber, type Post, type PostMeta, type SiteNumber } from "./types";

export * from "./types";

/** Published posts, newest first. In local dev this also includes drafts and future-dated posts. */
export const posts: PostMeta[] = allPosts;
export const numbers: Record<string, SiteNumber> = allNumbers;

const loaders = import.meta.glob<Post | null>(["/content/blog/*.md", "!/content/blog/_*.md"], {
  query: "?post",
  import: "default",
});

export function findPost(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}

export async function loadPost(slug: string): Promise<Post | null> {
  const meta = findPost(slug);
  if (!meta) return null;
  const load = loaders[meta.file];
  return load ? load() : null;
}

/** A company number by key, or undefined if it is missing or set to publish: false. */
export function getNumber(key: string): SiteNumber | undefined {
  return numbers[key];
}

/** Formatted number like "₹2Cr+", or the fallback if the number is not published. */
export function numberText(key: string, fallback = ""): string {
  const n = numbers[key];
  return n ? formatNumber(n) : fallback;
}
