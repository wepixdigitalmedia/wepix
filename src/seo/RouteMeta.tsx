import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_PAGE, PAGES, type PageMeta } from "./pages";
import { DEFAULT_OG_IMAGE, SITE_URL, findPost } from "@/content";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

function metaFor(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (PAGES[clean]) return PAGES[clean];
  const post = clean.startsWith("/blog/") ? findPost(clean.slice(6)) : undefined;
  if (post) return { title: `${post.title} | WePix Blog`, description: post.excerpt, image: post.cover };
  if (clean.startsWith("/work/")) {
    return { ...PAGES["/my-works"], canonical: clean };
  }
  return { ...DEFAULT_PAGE, noindex: true };
}

/** Keeps the document title, description, share tags and canonical link in step with the route. */
export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaFor(pathname);
    const url = `${SITE_URL}${meta.canonical ?? (pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/")}`;
    const image = (meta.image ?? DEFAULT_OG_IMAGE).startsWith("http") ? meta.image! : `${SITE_URL}${meta.image ?? DEFAULT_OG_IMAGE}`;
    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:image", image);
    setMeta("name", "robots", meta.noindex ? "noindex, follow" : "index, follow");
    setCanonical(url);
  }, [pathname]);

  return null;
}
