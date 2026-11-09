/**
 * WePix content plugin for Vite.
 *
 * 1. Reads /content (numbers.md, blog/*.md) and exposes it to the app as `virtual:wepix-content`.
 * 2. Turns each blog post into a lazily loaded module (`/content/blog/x.md?post`) with the Markdown
 *    already rendered to HTML, so the browser never ships a Markdown parser.
 * 3. On build, writes one HTML file per page and per post with its own title, description, share
 *    image, canonical link and structured data, plus sitemap.xml and rss.xml.
 *
 * Drafts and future-dated posts are visible in `npm run dev` only. In a build they are left out
 * completely, including their text, so nothing unpublished reaches the public bundle.
 */
import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { Marked } from "marked";
import type { Plugin, ResolvedConfig } from "vite";
import type { OutputBundle } from "rollup";
import { PAGES, type PageMeta } from "../src/seo/pages";
import {
  CATEGORIES,
  CTAS,
  DEFAULT_OG_IMAGE,
  POST_TYPES,
  SITE_NAME,
  SITE_URL,
  type CtaKey,
  type Post,
  type PostMeta,
  type PostType,
  type SiteNumber,
} from "../src/content/types";

const VIRTUAL_ID = "virtual:wepix-content";
const RESOLVED_VIRTUAL_ID = "\0" + VIRTUAL_ID;

// ---------------------------------------------------------------- parsing

export function splitFrontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const match = raw.replace(/^\uFEFF/, "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;
  return { data, body: match[2] };
}

function isoDate(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return value.trim();
  return undefined;
}

export function slugFromFile(file: string): string {
  return path
    .basename(file, ".md")
    .replace(/^\d{4}-\d{2}-\d{2}-/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function assetPath(value: string): string {
  if (/^(https?:)?\//.test(value)) return value;
  return `/content/blog/${value.replace(/^\.?\/?/, "")}`;
}

/** Convert Obsidian syntax to plain Markdown: ![[img.webp|alt]] and [[Wiki links]]. */
function fromObsidian(body: string): string {
  return body
    .replace(/!\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g, (_m, file: string, alt?: string) => `![${alt ?? ""}](${assetPath(file.trim())})`)
    .replace(/\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g, (_m, target: string, label?: string) => label ?? target)
    .replace(/%%[\s\S]*?%%/g, ""); // Obsidian comments
}

const marked = new Marked({ gfm: true });
marked.use({
  renderer: {
    image({ href, title, text }) {
      const t = title ? ` title="${escapeAttr(title)}"` : "";
      return `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}"${t} loading="lazy" decoding="async" />`;
    },
    link({ href, title, tokens }) {
      const inner = this.parser.parseInline(tokens);
      const t = title ? ` title="${escapeAttr(title)}"` : "";
      const external = /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);
      const ext = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${escapeAttr(href)}"${t}${ext}>${inner}</a>`;
    },
  },
});

function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#+\s.*$/gm, " ")
    .replace(/[*_`>#|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstParagraph(markdown: string): string {
  const para = markdown
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#") && !p.startsWith("!") && !p.startsWith("|"));
  const text = plainText(para ?? "");
  return text.length > 155 ? `${text.slice(0, 152).replace(/\s+\S*$/, "")}...` : text;
}

export function parsePost(absFile: string, root: string, raw: string): { post: Post; problems: string[] } {
  const problems: string[] = [];
  const { data, body: rawBody } = splitFrontmatter(raw);
  const body = fromObsidian(rawBody);
  const rel = "/" + path.relative(root, absFile).split(path.sep).join("/");

  const title = String(data.title ?? "").trim();
  if (!title) problems.push("missing title");
  if (title.length > 65) problems.push(`title is ${title.length} characters (keep under 65)`);

  const date = isoDate(data.date);
  if (!date) problems.push("missing or invalid date (use YYYY-MM-DD)");

  const typeRaw = String(data.type ?? "daily") as PostType;
  const type: PostType = typeRaw in POST_TYPES ? typeRaw : "daily";
  if (!(typeRaw in POST_TYPES)) problems.push(`unknown type "${typeRaw}", using daily`);

  const category = String(data.category ?? "Behind the scenes");
  if (!(CATEGORIES as readonly string[]).includes(category)) problems.push(`unknown category "${category}"`);

  const ctaRaw = String(data.cta ?? "strategy-call") as CtaKey;
  const cta: CtaKey = ctaRaw in CTAS ? ctaRaw : "strategy-call";
  if (!(ctaRaw in CTAS)) problems.push(`unknown cta "${ctaRaw}", using strategy-call`);

  const excerpt = String(data.excerpt ?? "").trim() || firstParagraph(body);
  if (excerpt.length > 160) problems.push(`excerpt is ${excerpt.length} characters (keep under 155)`);

  const cover = data.cover ? assetPath(String(data.cover)) : undefined;
  const coverAlt = data.coverAlt ? String(data.coverAlt) : undefined;
  if (cover && !coverAlt) problems.push("cover has no coverAlt");

  if (/\u2014/.test(raw)) problems.push("contains an em-dash (DESIGN.md 10.4)");
  if (/guarantee/i.test(body)) problems.push('mentions "guarantee" (DESIGN.md 10.3)');

  const words = plainText(body).split(" ").filter(Boolean).length;
  const meta: PostMeta = {
    slug: data.slug ? slugFromFile(String(data.slug)) : slugFromFile(absFile),
    file: rel,
    title: title || slugFromFile(absFile),
    date: date ?? "1970-01-01",
    updated: isoDate(data.updated),
    type,
    category,
    author: String(data.author ?? "Abdul Navas"),
    excerpt,
    cover,
    coverAlt,
    cta,
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
  };
  const html = marked.parse(body, { async: false }) as string;
  return { post: { ...meta, html }, problems };
}

export function parseNumbers(raw: string): { numbers: Record<string, SiteNumber>; problems: string[] } {
  const problems: string[] = [];
  const { data } = splitFrontmatter(raw);
  const list = Array.isArray(data.numbers) ? (data.numbers as Record<string, unknown>[]) : [];
  const numbers: Record<string, SiteNumber> = {};
  for (const item of list) {
    const key = String(item.key ?? "").trim();
    if (!key) {
      problems.push("a number has no key");
      continue;
    }
    const value = Number(item.value);
    if (!Number.isFinite(value)) problems.push(`${key}: value is not a number`);
    if (!item.asOf) problems.push(`${key}: missing asOf`);
    if (!item.source) problems.push(`${key}: missing source`);
    numbers[key] = {
      key,
      value: Number.isFinite(value) ? value : 0,
      prefix: String(item.prefix ?? ""),
      suffix: String(item.suffix ?? ""),
      label: String(item.label ?? key),
      asOf: String(item.asOf ?? ""),
      source: String(item.source ?? ""),
      verified: item.verified === true,
      publish: item.publish !== false,
    };
  }
  return { numbers, problems };
}

// ---------------------------------------------------------------- html helpers

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeAttr(s: string): string {
  return escapeHtml(s).replace(/"/g, "&quot;");
}
function absolute(url: string): string {
  return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

interface HeadInput {
  path: string;
  meta: PageMeta;
  type?: "website" | "article";
  jsonLd?: object[];
  published?: string;
  modified?: string;
}

function headTags({ path: p, meta, type = "website", jsonLd = [], published, modified }: HeadInput): string {
  const url = absolute(meta.canonical ?? p);
  const image = absolute(meta.image ?? DEFAULT_OG_IMAGE);
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex, follow" />` : "",
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    published ? `<meta property="article:published_time" content="${published}" />` : "",
    modified ? `<meta property="article:modified_time" content="${modified}" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="WePix Blog" href="${SITE_URL}/rss.xml" />`,
    ...jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`),
  ];
  return tags.filter(Boolean).join("\n    ");
}

/** Remove the template's own title/description/OG/Twitter tags, then insert ours. */
function withHead(template: string, head: string): string {
  const stripped = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "");
  return stripped.replace(/<\/head>/i, `    ${head}\n  </head>`);
}

function withRoot(html: string, inner: string): string {
  return html.replace(/<div id="root"><\/div>/, `<div id="root">${inner}</div>`);
}

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WePix Digital Media",
  alternateName: "WePix",
  url: SITE_URL,
  logo: absolute(DEFAULT_OG_IMAGE),
  address: { "@type": "PostalAddress", addressLocality: "Tiruppur", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  subOrganization: [
    { "@type": "Organization", name: "WePix Academy" },
    { "@type": "Organization", name: "WePix Sourcing" },
    { "@type": "Organization", name: "WeBlanks" },
  ],
};

// ---------------------------------------------------------------- route preloads

/**
 * Each page's code is its own file (React.lazy in App.tsx). Without help, a phone downloads the
 * main script, runs it, and only then learns which page file it needs: one extra round trip on
 * mobile data. These preload tags let the phone fetch the page file in parallel with the main one.
 */
function routeComponents(root: string): Map<string, string> {
  const app = fs.readFileSync(path.join(root, "src", "App.tsx"), "utf8");
  const files = new Map<string, string>();
  for (const m of app.matchAll(/const (\w+) = lazy\(\(\) => import\("\.\/([^"]+)"\)\)/g)) files.set(m[1], m[2]);
  const routes = new Map<string, string>();
  for (const m of app.matchAll(/<Route path="([^"]+)" element=\{<(\w+) \/>\}/g)) {
    const file = files.get(m[2]);
    if (file) routes.set(m[1], path.join(root, "src", `${file}.tsx`));
  }
  return routes;
}

function preloadTags(
  bundle: OutputBundle | null,
  moduleFile: string | undefined,
  base: string,
  heroImage?: string,
  heroImageSet?: { srcset: string; sizes: string },
): string {
  const tags: string[] = [];
  if (heroImage) tags.push(`<link rel="preload" as="image" href="${escapeAttr(heroImage)}" fetchpriority="high" />`);
  if (heroImageSet)
    tags.push(
      `<link rel="preload" as="image" imagesrcset="${escapeAttr(heroImageSet.srcset)}" imagesizes="${escapeAttr(heroImageSet.sizes)}" fetchpriority="high" />`,
    );
  if (!bundle || !moduleFile) return tags.join("\n    ");
  const byFacade = new Map<string, { fileName: string; imports: string[] }>();
  const byFile = new Map<string, { fileName: string; imports: string[]; isEntry: boolean }>();
  for (const out of Object.values(bundle)) {
    if (out.type !== "chunk") continue;
    byFile.set(out.fileName, { fileName: out.fileName, imports: out.imports, isEntry: out.isEntry });
    if (out.facadeModuleId) byFacade.set(path.normalize(out.facadeModuleId), out);
  }
  const start = byFacade.get(path.normalize(moduleFile));
  if (!start) return tags.join("\n    ");
  const seen = new Set<string>();
  const walk = (file: string) => {
    const c = byFile.get(file);
    if (!c || c.isEntry || seen.has(file)) return;
    seen.add(file);
    c.imports.forEach(walk);
  };
  walk(start.fileName);
  for (const f of seen) tags.push(`<link rel="modulepreload" crossorigin href="${base}${f}" />`);
  return tags.join("\n    ");
}

// ---------------------------------------------------------------- plugin

export function wepixContent(): Plugin {
  let config: ResolvedConfig;
  let root = process.cwd();
  let isBuild = false;
  const today = new Date().toISOString().slice(0, 10);
  let bundle: OutputBundle | null = null;

  const contentDir = () => path.join(root, "content");
  const blogDir = () => path.join(contentDir(), "blog");

  function readPosts(): { posts: Post[]; problems: string[] } {
    const problems: string[] = [];
    if (!fs.existsSync(blogDir())) return { posts: [], problems };
    const posts: Post[] = [];
    const seen = new Map<string, string>();
    for (const name of fs.readdirSync(blogDir()).sort()) {
      if (!name.endsWith(".md") || name.startsWith("_")) continue;
      const abs = path.join(blogDir(), name);
      const { post, problems: p } = parsePost(abs, root, fs.readFileSync(abs, "utf8"));
      p.forEach((msg) => problems.push(`blog/${name}: ${msg}`));
      if (seen.has(post.slug)) problems.push(`blog/${name}: slug "${post.slug}" is also used by ${seen.get(post.slug)}`);
      seen.set(post.slug, name);
      posts.push(post);
    }
    posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
    return { posts, problems };
  }

  const isPublic = (p: PostMeta) => !p.draft && p.date <= today;
  const visible = (posts: Post[]) => (isBuild ? posts.filter(isPublic) : posts);

  function readNumbers() {
    const file = path.join(contentDir(), "numbers.md");
    if (!fs.existsSync(file)) return { numbers: {}, problems: ["numbers.md is missing"] };
    return parseNumbers(fs.readFileSync(file, "utf8"));
  }

  function report(problems: string[]) {
    if (!problems.length) return;
    config.logger.warn(`\n[wepix-content] ${problems.length} content issue(s):\n  - ${problems.join("\n  - ")}\n`);
  }

  return {
    name: "wepix-content",
    enforce: "pre",
    configResolved(c) {
      config = c;
      root = c.root;
      isBuild = c.command === "build";
    },
    buildStart() {
      report([...readPosts().problems, ...readNumbers().problems]);
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return null;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        const posts = visible(readPosts().posts).map(({ html: _html, ...meta }) => meta);
        const { numbers } = readNumbers();
        const published = Object.fromEntries(Object.entries(numbers).filter(([, n]) => n.publish));
        return `export const posts = ${JSON.stringify(posts)};\nexport const numbers = ${JSON.stringify(published)};\n`;
      }
      const [file, query] = id.split("?");
      if (query === "post" && file.endsWith(".md")) {
        const abs = fs.existsSync(file) ? file : path.join(root, file);
        const { post } = parsePost(abs, root, fs.readFileSync(abs, "utf8"));
        if (isBuild && !isPublic(post)) return "export default null;";
        return `export default ${JSON.stringify(post)};`;
      }
      return null;
    },
    configureServer(server) {
      server.watcher.add(contentDir());
      const onChange = (file: string) => {
        if (!file.startsWith(contentDir())) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        report([...readPosts().problems, ...readNumbers().problems]);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("change", onChange);
      server.watcher.on("add", onChange);
      server.watcher.on("unlink", onChange);
    },
    generateBundle(_options, output) {
      bundle = output;
    },
    closeBundle() {
      if (!isBuild) return;
      const routes = routeComponents(root);
      const preload = (urlPath: string, heroImage?: string, heroImageSet?: PageMeta["heroImageSet"]) =>
        preloadTags(bundle, routes.get(urlPath), config.base ?? "/", heroImage, heroImageSet);
      const outDir = path.resolve(root, config.build.outDir);
      const indexFile = path.join(outDir, "index.html");
      if (!fs.existsSync(indexFile)) return;
      const template = fs.readFileSync(indexFile, "utf8");
      const posts = readPosts().posts.filter(isPublic);

      const write = (urlPath: string, html: string) => {
        const file = urlPath === "/" ? indexFile : path.join(outDir, `${urlPath.replace(/^\//, "")}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      };

      // Pages
      for (const [urlPath, meta] of Object.entries(PAGES)) {
        const jsonLd = urlPath === "/" ? [ORGANIZATION] : [];
        const extra = preload(urlPath, meta.heroImage, meta.heroImageSet);
        write(urlPath, withHead(template, headTags({ path: urlPath, meta, jsonLd }) + (extra ? `\n    ${extra}` : "")));
      }

      // Blog posts, with the article in the HTML so crawlers and link previews see real content
      for (const post of posts) {
        const urlPath = `/blog/${post.slug}`;
        const meta: PageMeta = { title: `${post.title} | WePix Blog`, description: post.excerpt, image: post.cover };
        const article = {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          author: { "@type": "Person", name: post.author },
          publisher: { "@type": "Organization", name: "WePix Digital Media", logo: { "@type": "ImageObject", url: absolute(DEFAULT_OG_IMAGE) } },
          image: absolute(post.cover ?? DEFAULT_OG_IMAGE),
          mainEntityOfPage: absolute(urlPath),
          articleSection: post.category,
        };
        const body = `<main class="container max-w-3xl py-16"><article><p>${escapeHtml(post.category)} · ${post.date}</p><h1>${escapeHtml(
          post.title,
        )}</h1>${post.html}</article></main>`;
        const html = withHead(
          template,
          headTags({ path: urlPath, meta, type: "article", jsonLd: [article], published: post.date, modified: post.updated ?? post.date }) +
            `\n    ${preload("/blog/:slug", post.cover)}`,
        );
        write(urlPath, withRoot(html, body));
      }

      // Sitemap
      const urls = [
        ...Object.entries(PAGES)
          .filter(([, m]) => !m.noindex && !m.canonical)
          .map(([p]) => ({ loc: absolute(p === "/" ? "/" : p), lastmod: today })),
        ...posts.map((p) => ({ loc: absolute(`/blog/${p.slug}`), lastmod: p.updated ?? p.date })),
      ];
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${escapeHtml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`,
      );

      // RSS
      const items = posts
        .slice(0, 50)
        .map(
          (p) => `    <item>
      <title>${escapeHtml(p.title)}</title>
      <link>${absolute(`/blog/${p.slug}`)}</link>
      <guid isPermaLink="true">${absolute(`/blog/${p.slug}`)}</guid>
      <pubDate>${new Date(`${p.date}T09:00:00+05:30`).toUTCString()}</pubDate>
      <category>${escapeHtml(p.category)}</category>
      <description>${escapeHtml(p.excerpt)}</description>
    </item>`,
        )
        .join("\n");
      fs.writeFileSync(
        path.join(outDir, "rss.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>WePix Blog</title>\n    <link>${SITE_URL}/blog</link>\n    <description>Daily notes and weekly news from WePix.</description>\n    <language>en-IN</language>\n${items}\n  </channel>\n</rss>\n`,
      );

      config.logger.info(
        `[wepix-content] wrote ${Object.keys(PAGES).length} pages, ${posts.length} blog post(s), sitemap.xml (${urls.length} URLs) and rss.xml`,
      );
    },
  };
}
