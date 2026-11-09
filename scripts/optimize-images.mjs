#!/usr/bin/env node
/**
 * Make phone-friendly WebP copies of every PNG/JPG the site uses.
 *
 *   npm run images:optimize          convert new or changed images
 *   npm run images:optimize -- --dry list what would be converted
 *
 * Looks in public/ (except og/, which must stay JPG for link previews) and src/assets/.
 * Writes name.webp next to name.png. The original stays in place so nothing breaks,
 * but the code should point at the .webp. Width limits follow DESIGN.md section 8.
 * Needs cwebp (brew install webp) and macOS sips.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DRY = process.argv.includes("--dry");
const DIRS = [path.join(ROOT, "public"), path.join(ROOT, "src", "assets")];
const SKIP = [/[\\/]public[\\/]og[\\/]/, /[\\/]public[\\/]content[\\/]/, /favicon/];
const RASTER = /\.(png|jpe?g)$/i;

/** Widest the image is ever shown (CSS px) times about 2 for sharp phone screens. */
function maxWidth(file) {
  const f = file.replace(/\\/g, "/");
  if (/\/team\/group/.test(f)) return 1600;
  if (/\/team\//.test(f)) return 720;
  if (/\/brands\/|logo|icon|badge/i.test(f)) return 480;
  if (/\/gallery\/|\/my-works\//.test(f)) return 1080;
  return 1600;
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

let before = 0, after = 0, count = 0;
for (const file of DIRS.flatMap(walk)) {
  if (!RASTER.test(file) || SKIP.some((re) => re.test(file))) continue;
  const out = file.replace(RASTER, ".webp");
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(file).mtimeMs) continue;
  count++;
  if (DRY) { console.log("would convert", path.relative(ROOT, file)); continue; }
  const width = Number(execFileSync("sips", ["-g", "pixelWidth", file]).toString().match(/pixelWidth:\s*(\d+)/)?.[1] ?? 0);
  const args = ["-quiet", "-q", "78", "-m", "6", "-metadata", "none", "-alpha_q", "90"];
  const limit = maxWidth(file);
  if (width > limit) args.push("-resize", String(limit), "0");
  execFileSync("cwebp", [...args, file, "-o", out]);
  before += fs.statSync(file).size; after += fs.statSync(out).size;
}
if (DRY) console.log(`${count} image(s) to convert`);
else console.log(`${count} converted: ${(before / 1048576).toFixed(1)} MB to ${(after / 1048576).toFixed(1)} MB`);
