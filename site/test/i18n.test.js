import { test } from "node:test";
import assert from "node:assert/strict";
import { loadDictionary, leafKeys, createTranslator } from "../src/lib/i18n.js";
import { config } from "../src/config.js";
import { photos } from "../src/photos.js";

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

test("every slide, city, cost item, programme item, timeline event and trip has texts", () => {
  for (const dict of [nl, en]) {
    for (const s of config.slides) assert.ok(dict.hero.slides[s.id]?.label, `slide label ${s.id}`);
    for (const p of photos) assert.ok(dict.photos[p.id]?.alt, `photo alt ${p.id}`);
    for (const s of config.slides) assert.ok(photos.some((p) => p.id === s.photo), `slide photo ${s.photo}`);
    for (const c of config.cities) assert.ok(photos.some((p) => p.id === c.card), `city photo ${c.card}`);
    for (const c of config.cities) assert.ok(dict.home.cities[c.id]?.title, c.id);
    for (const i of config.costs.items) assert.ok(dict.costs.items[i.id], i.id);
    for (const e of config.timeline) {
      assert.ok(dict.timeline.events[e.id]?.title, `timeline title ${e.id}`);
    }
    for (const p of config.programme) assert.ok(dict.programme.items[p.item], p.item);
    for (const trip of config.pastTrips) {
      assert.ok(dict.recap.trips[trip.id]?.city && dict.recap.trips[trip.id]?.country, `trip ${trip.id}`);
    }
  }
});

test("missing keys and variables throw", () => {
  const t = createTranslator(nl, "nl");
  assert.throws(() => t("nope.missing"), /Missing translation/);
  assert.throws(() => t("hero.slideOf", { n: 1 }), /Missing variable/);
});
