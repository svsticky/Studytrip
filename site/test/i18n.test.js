import { test } from "node:test";
import assert from "node:assert/strict";
import { loadDictionary, leafKeys, createTranslator } from "../src/lib/i18n.js";
import { config } from "../src/config.js";

const nl = loadDictionary("nl");
const en = loadDictionary("en");

test("both languages have exactly the same keys", () => {
  assert.deepEqual(leafKeys(nl).sort(), leafKeys(en).sort());
});

test("no translation is empty", () => {
  for (const [lang, dict] of [["nl", nl], ["en", en]]) {
    const t = createTranslator(dict, lang);
    for (const key of leafKeys(dict)) assert.notEqual(t(key).trim(), "", `${lang}: ${key}`);
  }
});

test("both languages use the same {variables} per key", () => {
  const vars = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  const tn = createTranslator(nl, "nl");
  const te = createTranslator(en, "en");
  for (const key of leafKeys(nl)) assert.deepEqual(vars(tn(key)), vars(te(key)), key);
});

test("every slide, city, cost item and key date has texts", () => {
  for (const dict of [nl, en]) {
    for (const s of config.slides) assert.ok(dict.hero.slides[s.id]?.label && dict.hero.slides[s.id]?.alt, s.id);
    for (const c of config.cities) assert.ok(dict.programme.cities[c.id], c.id);
    for (const i of config.costs.items) assert.ok(dict.costs.items[i.id], i.id);
    for (const d of config.keyDates) assert.ok(dict.home.keyDates[d.id], d.id);
    for (const day of config.days) for (const item of day.items) assert.ok(dict.programme.items[item], item);
  }
});

test("missing keys and variables throw", () => {
  const t = createTranslator(nl, "nl");
  assert.throws(() => t("nope.missing"), /Missing translation/);
  assert.throws(() => t("hero.slideOf", { n: 1 }), /Missing variable/);
});
