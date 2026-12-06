import test from "node:test";
import assert from "node:assert/strict";
import { config } from "../src/config.js";
import { loadDictionary, createTranslator } from "../src/lib/i18n.js";
import { Presentation } from "../src/components/presentation.js";

const render = (lang, overrides = {}) =>
  String(Presentation({ lang, t: createTranslator(loadDictionary(lang), lang), config: { ...config, ...overrides } }));

for (const lang of config.languages) {
  test(`${lang}: links to the slides on Drive without loading the viewer`, () => {
    const out = render(lang);
    const base = `https://drive.google.com/file/d/${config.presentation.driveId}`;
    assert.ok(out.includes(`href="${base}/view"`));
    assert.ok(out.includes(`data-presentation="${base}/preview"`));
    assert.ok(!out.includes("<iframe"));
  });
}

test("without a presentation there is no section", () => {
  assert.equal(render("nl", { presentation: null }), "");
});
