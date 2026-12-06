import test from "node:test";
import assert from "node:assert/strict";
import { config } from "../src/config.js";
import { loadDictionary, createTranslator } from "../src/lib/i18n.js";
import { PAGES, pathFor } from "../src/routes.js";
import { pages } from "../src/pages/index.js";
import { Header } from "../src/components/header.js";

const context = (lang) => ({ lang, page: "presentation", locale: config.locales[lang], t: createTranslator(loadDictionary(lang), lang), config });

for (const lang of config.languages) {
  test(`${lang}: links to the slides on Drive without loading the viewer`, () => {
    const out = String(pages.presentation(context(lang)).main);
    const base = `https://drive.google.com/file/d/${config.presentation.driveId}`;
    assert.ok(out.includes(`href="${base}/view"`));
    assert.ok(out.includes(`data-presentation="${base}/preview"`));
    assert.ok(!out.includes("<iframe"));
  });
}

for (const lang of config.languages) {
  test(`${lang}: the presentation page is built and linked in the menu`, () => {
    assert.ok(PAGES.includes("presentation"));
    assert.match(String(Header(context(lang))), new RegExp(`href="${pathFor(lang, "presentation")}"\\s+aria-current="page"`));
  });
}
