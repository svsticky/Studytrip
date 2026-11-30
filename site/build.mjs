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
import { placeholderSvg } from "./src/placeholders.js";
import { rootPage } from "./src/root.js";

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

  // Static files: our CSS/JS, the shared countdown logic, brand assets from the existing site.
  cpSync(join(here, "public"), join(outDir, "static"), { recursive: true });
  cpSync(join(here, "src/lib/countdown.js"), join(outDir, "static/js/countdown.js"));
  for (const file of ["logo-emblem.png", "sticky-head-gold.svg"]) {
    cpSync(join(here, "../assets/brand", file), join(outDir, "static/brand", file));
  }
  cpSync(join(here, "../favicon.ico"), join(outDir, "favicon.ico"));
  for (const sponsor of config.sponsors) {
    cpSync(join(here, "assets/sponsors", sponsor.logo), join(outDir, "static/sponsors", sponsor.logo));
  }
  write("static/css/tokens.css", tokensCss());

  // Placeholder photos. Labels are place names, the same in both languages.
  const nlSlides = dicts.nl.hero.slides;
  for (const slide of config.slides) {
    for (const kind of ["card", "hero"]) {
      write(`static/img/placeholder-${slide.id}-${kind}.svg`, placeholderSvg(slide.id, nlSlides[slide.id].label, kind));
    }
  }
  return outDir;
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const out = build(process.argv[2] ? resolve(process.argv[2]) : undefined);
  console.log(`Built site into ${out}`);
}
