#!/usr/bin/env node
/**
 * Sync site content from the Obsidian vault into this repo.
 *
 *   npm run content:sync            copy, convert images, check
 *   npm run content:sync -- --dry   show what would change, write nothing
 *   npm run content:sync -- --force allow deleting every post when the vault folder is empty
 *
 * Source (override with WEPIX_CONTENT_SOURCE):
 *   ~/Abdul's Obsidian Brain/Abdul's Obsidian Brain/Knowledge/Website/Content
 *
 * What it does
 * - numbers.md and blog/, team/, clients/ Markdown files are mirrored into ./content
 *   (files starting with "_" are templates and are copied but never published).
 * - Images inside those folders (jpg, jpeg, png, heic, webp) are resized and converted to WebP
 *   into ./public/content/<folder>/, within the DESIGN.md size limits.
 * - Image references in the Markdown (![[photo.jpg]], cover: photo.jpg) are rewritten to .webp.
 * - Prints problems: missing title or date, em-dashes, "guarantee", missing cover files, big images.
 *
 * Runs on the Mac only (needs cwebp from Homebrew and macOS sips). The converted files are
 * committed, so the hosting build does not need these tools.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE =
  process.env.WEPIX_CONTENT_SOURCE ||
  path.join(os.homedir(), "Abdul's Obsidian Brain", "Abdul's Obsidian Brain", "Knowledge", "Website", "Content");
const DRY = process.argv.includes("--dry");
const FORCE = process.argv.includes("--force");

const COLLECTIONS = {
  blog: { maxWidth: 1600, maxKB: 250 },
  team: { maxWidth: 800, maxKB: 100 },
  clients: { maxWidth: 600, maxKB: 80 },
};
const IMAGE_EXT = /\.(jpe?g|png|heic|webp)$/i;

const problems = [];
const changes = [];

function log(msg) {
  console.log(msg);
}
function rel(p) {
  return path.relative(ROOT, p) || ".";
}
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith(".")) return [];
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}
function write(file, content) {
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (old === content) return;
  changes.push(`${old === null ? "add" : "update"} ${rel(file)}`);
  if (DRY) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
function remove(file) {
  changes.push(`delete ${rel(file)}`);
  if (!DRY) fs.unlinkSync(file);
}
function have(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function toWebp(src, dest, maxWidth) {
  if (fs.existsSync(dest) && fs.statSync(dest).mtimeMs >= fs.statSync(src).mtimeMs) return;
  changes.push(`image ${rel(dest)}`);
  if (DRY) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  let input = src;
  if (/\.heic$/i.test(src)) {
    input = path.join(os.tmpdir(), `${path.basename(src, path.extname(src))}-${Date.now()}.jpg`);
    execFileSync("sips", ["-s", "format", "jpeg", src, "--out", input], { stdio: "ignore" });
  }
  const width = Number(
    execFileSync("sips", ["-g", "pixelWidth", input]).toString().match(/pixelWidth:\s*(\d+)/)?.[1] ?? 0,
  );
  const args = ["-quiet", "-q", "80", "-m", "6", "-metadata", "none"];
  if (width > maxWidth) args.push("-resize", String(maxWidth), "0");
  execFileSync("cwebp", [...args, input, "-o", dest]);
  if (input !== src) fs.rmSync(input, { force: true });
}

/** Point image references at the converted .webp files. */
function rewriteImages(markdown, convertedNames) {
  let out = markdown;
  for (const name of convertedNames) {
    const webp = name.replace(IMAGE_EXT, ".webp");
    if (webp === name) continue;
    out = out.split(name).join(webp);
  }
  return out;
}

function checkMarkdown(file, text, collection) {
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const front = fm ? fm[1] : "";
  const name = `${collection}/${path.basename(file)}`;
  if (path.basename(file).startsWith("_")) return;
  if (collection === "blog") {
    if (!/^title:\s*\S/m.test(front)) problems.push(`${name}: missing title`);
    if (!/^date:\s*\d{4}-\d{2}-\d{2}/m.test(front)) problems.push(`${name}: missing date (YYYY-MM-DD)`);
    const cover = front.match(/^cover:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "");
    if (cover && !/^(https?:)?\//.test(cover)) {
      const target = path.join(ROOT, "public", "content", "blog", cover);
      if (!fs.existsSync(target) && !DRY) problems.push(`${name}: cover "${cover}" not found in public/content/blog/`);
    }
    if (/^draft:\s*true/m.test(front)) log(`  draft (stays hidden): ${name}`);
  }
  if (text.includes("—")) problems.push(`${name}: contains an em-dash`);
  if (/guarantee/i.test(text.replace(front, ""))) problems.push(`${name}: mentions "guarantee"`);
}

// ---------------------------------------------------------------- run

if (!fs.existsSync(SOURCE)) {
  console.error(`Content folder not found:\n  ${SOURCE}\nCreate it in the vault, or set WEPIX_CONTENT_SOURCE.`);
  process.exit(1);
}
const canConvert = have("cwebp") && have("sips");
if (!canConvert) problems.push("cwebp or sips not found, images were not converted (brew install webp)");

log(`Syncing from ${SOURCE}${DRY ? " (dry run)" : ""}`);

// numbers.md
const numbersSrc = path.join(SOURCE, "numbers.md");
if (fs.existsSync(numbersSrc)) {
  const text = fs.readFileSync(numbersSrc, "utf8");
  for (const block of text.split(/\n\s*-\s+key:/).slice(1)) {
    const key = block.split("\n")[0].trim();
    if (!/\basOf:\s*\S/.test(block)) problems.push(`numbers.md: ${key} has no asOf`);
    if (!/\bsource:\s*\S/.test(block)) problems.push(`numbers.md: ${key} has no source`);
  }
  write(path.join(ROOT, "content", "numbers.md"), text);
}

for (const [collection, limits] of Object.entries(COLLECTIONS)) {
  const srcDir = path.join(SOURCE, collection);
  const destDir = path.join(ROOT, "content", collection);
  const imgDir = path.join(ROOT, "public", "content", collection);
  const files = walk(srcDir);
  const mdFiles = files.filter((f) => f.endsWith(".md"));
  const images = files.filter((f) => IMAGE_EXT.test(f));

  // Images first, so cover checks can see them.
  const converted = [];
  if (canConvert) {
    for (const img of images) {
      const dest = path.join(imgDir, path.basename(img).replace(IMAGE_EXT, ".webp"));
      toWebp(img, dest, limits.maxWidth);
      converted.push(path.basename(img));
      if (!DRY && fs.existsSync(dest) && fs.statSync(dest).size > limits.maxKB * 1024) {
        problems.push(`${collection}/${path.basename(dest)} is ${Math.round(fs.statSync(dest).size / 1024)} KB (limit ${limits.maxKB} KB)`);
      }
    }
  }

  // Markdown mirror
  const existing = fs.existsSync(destDir) ? fs.readdirSync(destDir).filter((f) => f.endsWith(".md")) : [];
  const published = (list) => list.filter((f) => !path.basename(f).startsWith("_"));
  if (published(mdFiles).length === 0 && published(existing).length > 0 && !FORCE) {
    problems.push(`${collection}: the vault folder has no files but the site has ${published(existing).length}. Nothing deleted. Use --force if that is intended.`);
  } else {
    const keep = new Set(mdFiles.map((f) => path.basename(f)));
    for (const f of existing) if (!keep.has(f)) remove(path.join(destDir, f));
  }
  for (const md of mdFiles) {
    const text = rewriteImages(fs.readFileSync(md, "utf8"), converted);
    write(path.join(destDir, path.basename(md)), text);
    checkMarkdown(md, text, collection);
  }
}

log(changes.length ? `\n${changes.length} change(s):\n  ${changes.join("\n  ")}` : "\nNo changes.");
if (problems.length) {
  log(`\n${problems.length} problem(s) to fix:\n  - ${problems.join("\n  - ")}`);
  process.exitCode = 1;
} else {
  log("\nNo problems found.");
}
log("\nNext: npm run dev to preview, then commit and push to publish.");
