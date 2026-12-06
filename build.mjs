// Builds the static site into site/dist: one folder per language and page.
// Usage: node site/build.mjs [outDir]
import { mkdirSync, writeFileSync, cpSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./src/config.js";
import { PAGES, fileFor } from "./src/routes.js";
import { loadDictionary, createTranslator } from "./src/lib/i18n.js";
import { pages } from "./src/pages/index.js";
import { Layout } from "./src/components/layout.js";
import { tokensCss } from "./src/tokens.js";
import { rootPage } from "./src/root.js";
import { furkanPage } from "./src/furkan.js";
import { albums, photoSource } from "./src/recap.js";
import { versionAssets } from "./src/lib/asset-version.js";

const here = dirname(fileURLToPath(import.meta.url));

export function build(outDir = join(here, "dist")) {
  rmSync(outDir, { recursive: true, force: true });
  const write = (file, content) => {
    const path = join(outDir, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, String(content));
  };

  const dicts = Object.fromEntries(config.languages.map((lang) => [lang, loadDictionary(lang)]));

  for (const lang of config.languages) {
    const t = createTranslator(dicts[lang], lang);
    for (const page of PAGES) {
      const ctx = { lang, locale: config.locales[lang], t, page, config };
      const result = pages[page](ctx);
      write(fileFor(lang, page), Layout(ctx, result));
    }
  }
  write("index.html", rootPage(config, dicts));
  write("furkan/index.html", furkanPage(config));

  // Static files: our CSS/JS, the shared countdown logic, brand assets from the existing site.
  cpSync(join(here, "public"), join(outDir, "static"), { recursive: true });
  cpSync(join(here, "src/lib/countdown.js"), join(outDir, "static/js/countdown.js"));
  cpSync(join(here, "src/lib/timeline.js"), join(outDir, "static/js/timeline.js"));
  cpSync(join(here, "src/lib/contact-form.js"), join(outDir, "static/js/contact-form.js"));
  cpSync(join(here, "src/lib/snow.js"), join(outDir, "static/js/snow.js"));
  cpSync(join(here, "src/lib/easter-egg.js"), join(outDir, "static/js/easter-egg.js"));
  for (const file of ["logo-emblem.png", "sticky-head-gold.svg"]) {
    cpSync(join(here, "assets/brand", file), join(outDir, "static/brand", file));
  }
  cpSync(join(here, "favicon.ico"), join(outDir, "favicon.ico"));
  for (const sponsor of config.sponsors) {
    cpSync(join(here, "assets/sponsors", sponsor.logo), join(outDir, "static/sponsors", sponsor.logo));
  }
  write("static/css/tokens.css", tokensCss());

  // Photo albums of previous trips, and the Tokyo 2026 logo from the current site.
  for (const album of Object.values(albums)) {
    for (const p of album.photos) cpSync(join(here, album.from, photoSource(p)), join(outDir, "static", album.dir, p.file));
  }
  cpSync(join(here, "assets/tokyo-2026-logo.png"), join(outDir, "static/recap/tokyo-2026-logo.png"));

  // Atmosphere photos (made by scripts/process-photos.mjs).
  cpSync(join(here, "assets/photos"), join(outDir, "static/photos"), { recursive: true });
  // Last: so browsers never pair a new page with old cached CSS or JS.
  versionAssets(outDir);
  return outDir;
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const out = build(process.argv[2] ? resolve(process.argv[2]) : undefined);
  console.log(`Built site into ${out}`);
  if (config.signup.placeholder) {
    console.warn(`WARNING: the sign-up button links to a placeholder (${config.signup.url}). Put the real Google Form link in src/config.js and remove placeholder: true.`);
  }
}
