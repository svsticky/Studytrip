// Turns the original Unsplash downloads into web versions in assets/photos/:
// <id>-lg and <id>-sm, each as .webp and .jpg, cropped around the focus point.
// Needs macOS `sips` and `cwebp` (brew install webp). Metadata is dropped:
// sips writes an intermediate PNG (no EXIF), from which the JPG and WebP are made.
// Note: sips maps formatOptions non-linearly (78 ≈ maximum); 40 gives ~300 kB at 1920px.
//
// Usage: node scripts/process-photos.mjs <folder with originals> [photo id ...]
// Originals are named <unsplash-id>.jpg, or <photo id>.jpg for photos without an Unsplash id.
// With photo ids, only those are (re)made; the others stay as they are.
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { photos, PHOTO_SIZES, cropRect } from "../src/photos.js";

const here = dirname(fileURLToPath(import.meta.url));
const rawDir = process.argv[2] ? resolve(process.argv[2]) : null;
if (!rawDir) throw new Error("Usage: node scripts/process-photos.mjs <folder with originals>");
const only = process.argv.slice(3);
for (const id of only) if (!photos.some((p) => p.id === id)) throw new Error(`Unknown photo id: ${id}`);
const outDir = join(here, "../assets/photos");
mkdirSync(outDir, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "photos-"));

const run = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "pipe", "pipe"] }).toString();
const size = (file) => {
  const out = run("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file]);
  return { w: Number(out.match(/pixelWidth: (\d+)/)[1]), h: Number(out.match(/pixelHeight: (\d+)/)[1]) };
};

try {
  for (const p of only.length ? photos.filter((p) => only.includes(p.id)) : photos) {
    const src = join(rawDir, `${p.unsplash ?? p.id}.jpg`);
    if (!existsSync(src)) {
      console.error(`Missing original for ${p.id}: ${src}`);
      process.exitCode = 1;
      continue;
    }
    const { w, h } = size(src);
    for (const [name, target] of Object.entries(PHOTO_SIZES)) {
      const r = cropRect(w, h, target.width, target.height, p.focus[name]);
      const png = join(tmp, `${p.id}-${name}.png`);
      run("sips", ["-s", "format", "png", "--cropOffset", String(r.y), String(r.x), "-c", String(r.h), String(r.w), src, "--out", png]);
      run("sips", ["-z", String(target.height), String(target.width), png]);
      const base = join(outDir, `${p.id}-${name}`);
      run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "40", png, "--out", `${base}.jpg`]);
      run("cwebp", ["-quiet", "-q", "68", "-metadata", "none", png, "-o", `${base}.webp`]);
      console.log(`${p.id}-${name}: crop ${r.w}x${r.h} at ${r.x},${r.y}`);
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
