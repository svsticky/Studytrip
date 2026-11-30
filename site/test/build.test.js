import { test, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "../build.mjs";
import { PAGES, pathFor, fileFor } from "../src/routes.js";
import { config } from "../src/config.js";
import { loadDictionary, createTranslator } from "../src/lib/i18n.js";
import { SignupStatus } from "../src/pages/signup.js";
import { FaqList } from "../src/pages/faq.js";
import { tokens } from "../src/tokens.js";

let out;
before(() => {
  out = build(mkdtempSync(join(tmpdir(), "studytrip-site-")));
});
const read = (lang, page) => readFileSync(join(out, fileFor(lang, page)), "utf8");

test("every page exists in both languages with the right lang attribute", () => {
  for (const lang of config.languages) {
    for (const page of PAGES) assert.match(read(lang, page), new RegExp(`<html lang="${lang}">`), `${lang}/${page}`);
  }
});

test("the language switch links to the same page in the other language", () => {
  for (const page of PAGES) {
    const html = read("nl", page);
    assert.ok(html.includes(`href="${pathFor("en", page)}" hreflang="en"`), page);
    assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${pathFor("en", page)}"`), page);
  }
});

test("NL / EN are shown as text, the current one marked", () => {
  const html = read("en", "costs");
  assert.match(html, /<span aria-hidden="true">NL<\/span>/);
  assert.match(html, /data-lang="en" aria-current="true"/);
});

test("the active nav item is marked", () => {
  assert.match(read("nl", "costs"), /href="\/nl\/kosten\/" aria-current="page"/);
});

test("the countdown board has units and end text in the page language", () => {
  const nlHome = read("nl", "home");
  const enHome = read("en", "home");
  assert.match(nlHome, /data-done="WE ZIJN ONDERWEG"/);
  assert.match(enHome, /data-done="WE&#39;RE ON OUR WAY"/);
  assert.match(nlHome, /flap-group__label">dagen</);
  assert.match(enHome, /flap-group__label">days</);
  assert.match(nlHome, /data-target="2027-04-17T00:00:00\+02:00"/);
});

test("dates are formatted per language", () => {
  assert.ok(read("nl", "home").includes("17–26 april 2027"));
  assert.ok(read("en", "home").includes("17\u2009–\u200926 April 2027"));
});

test("no unreplaced {variables} end up on a page", () => {
  for (const lang of config.languages) for (const page of PAGES) assert.doesNotMatch(read(lang, page).replace(/<script[\s\S]*?<\/script>/g, ""), /\{\w+\}/, `${lang}/${page}`);
});

test("CSS uses no colour literals outside the tokens", () => {
  const css = readFileSync(join(out, "static/css/site.css"), "utf8");
  assert.deepEqual(css.match(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/gi) ?? [], []);
  const generated = readFileSync(join(out, "static/css/tokens.css"), "utf8");
  for (const [name, value] of Object.entries(tokens)) assert.ok(generated.includes(`--${name}: ${value};`));
});

test("root page redirects to the saved or default language", () => {
  const html = readFileSync(join(out, "index.html"), "utf8");
  assert.match(html, /localStorage\.getItem\("lang"\)/);
  assert.match(html, /url=\/nl\//);
});

test("placeholder images exist for every slide", () => {
  for (const s of config.slides) for (const kind of ["card", "hero"]) assert.ok(existsSync(join(out, `static/img/placeholder-${s.id}-${kind}.svg`)));
});

test("sign-up: empty state without a URL, external link with one", () => {
  const ctx = { lang: "nl", locale: "nl-NL", t: createTranslator(loadDictionary("nl"), "nl"), page: "signup", config };
  const closed = String(SignupStatus(ctx, { url: null, opens: null, deadline: null }));
  assert.match(closed, /data-signup-state="closed"/);
  assert.match(closed, /class="tbd"/);
  assert.doesNotMatch(closed, /<a /);
  const open = String(SignupStatus(ctx, { url: "https://example.org/form", opens: "2026-12-01", deadline: "2027-01-15" }));
  assert.match(open, /href="https:\/\/example\.org\/form"/);
  assert.match(open, /15 januari 2027/);
  assert.match(open, /opent een externe website/);
});

test("FAQ shows an empty state without questions", () => {
  const ctx = { lang: "en", locale: "en-GB", t: createTranslator(loadDictionary("en"), "en"), page: "faq", config };
  assert.match(String(FaqList(ctx, [])), /No questions here yet/);
});

test("sponsors: wall on both home pages, logo row in the footer of every page", () => {
  for (const lang of config.languages) {
    assert.match(read(lang, "home"), /id="sponsors"/);
    for (const page of PAGES) {
      const html = read(lang, page);
      const footer = html.slice(html.indexOf('<footer class="site-footer">'));
      for (const s of config.sponsors) {
        assert.ok(footer.includes(`src="/static/sponsors/${s.logo}"`), `${lang}/${page}: ${s.name} logo`);
        // The name lives in the logo; the alt text names the sponsor for screen readers.
        assert.ok(footer.includes(`alt="${createTranslator(loadDictionary(lang), lang)("sponsors.logo", { name: s.name })}"`), `${lang}/${page}: ${s.name} alt`);
      }
    }
  }
  for (const s of config.sponsors) assert.ok(existsSync(join(out, "static/sponsors", s.logo)), s.logo);
  assert.doesNotMatch(read("nl", "home"), /sponsor(-mini)?__name/);
});

test("sponsors: nothing is rendered without sponsors", async () => {
  const { SponsorWall, SponsorStrip } = await import("../src/components/sponsors.js");
  const ctx = { lang: "nl", locale: "nl-NL", t: createTranslator(loadDictionary("nl"), "nl"), page: "home", config: { ...config, sponsors: [] } };
  assert.equal(SponsorWall(ctx), "");
  assert.equal(SponsorStrip(ctx), "");
});
