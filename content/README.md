# Site content

Everything real on wepix.in (numbers, blog posts, team, clients) lives in this folder. Pages read from here, so a number changed once changes everywhere. Rules for what may be published are in `DESIGN.md` (sections 8, 10, 11 and 12).

The source of truth is the Obsidian vault folder `Knowledge/Website/Content/`. Run `npm run content:sync` to copy it here, compress images and check for problems. You can also edit the files here directly.

## Folders

| Path | What | Read by |
|---|---|---|
| `numbers.md` | Company numbers with "as of" month and source | Home, Fashion, Webinar stats |
| `blog/*.md` | Blog posts, one file per post | /blog, /blog/<slug>, sitemap, RSS |
| `team/*.md` | One file per person (template only, not wired yet) | People page, later |
| `clients/*.md` | One file per client (template only, not wired yet) | Case studies, logos, later |
| `../public/content/blog/` | Images used by posts (WebP) | Post covers and inline images |

Files whose name starts with `_` are templates and never published.

## Blog post front matter

```yaml
---
title: Behind the shoot: 140 products in 2 days      # required, under 65 characters
date: 2026-11-09                                     # required, YYYY-MM-DD. Future dates stay hidden until that day's build.
type: daily                                          # daily | weekly | playbook | case-study
category: Fashion D2C                                # Fashion D2C | Jewellery | B2B | AI Studio | Academy | Behind the scenes
author: Abdul Navas
excerpt: One or two sentences for cards and Google.  # under 155 characters; first paragraph is used if empty
cover: 2026-11-09-shoot.webp                         # file in public/content/blog/ (or a full /path)
coverAlt: The team styling a saree on set in Tirupur
cta: strategy-call                                   # strategy-call | masterclass | ad-angles | academy | ai-studio
draft: false                                         # true = only visible in local preview
---
```

File name: `YYYY-MM-DD-short-title.md`. The web address becomes `/blog/short-title`. Add `slug:` to choose a different address.

Obsidian image embeds like `![[photo.webp]]` work. The image must be in `public/content/blog/` (the sync script puts it there).

## Numbers

Every number needs `asOf` and `source`. Set `verified: true` only once Abdul has confirmed it. Set `publish: false` to hide it everywhere.

## Good to know

- Drafts and future-dated posts never reach the public site, but **images** in `public/content/` are public files once pushed. Don't upload a photo before it is cleared to publish.
- The `ad-angles` CTA opens the booking form for now. It will point to the free Ad Angle Generator once that tool is live.
- Posts are built into the site when it deploys, so a post dated tomorrow appears after the next deploy on or after that day.
- `npm run build` prints any content problems (missing alt text, em-dashes, "guarantee", long titles) as warnings.
