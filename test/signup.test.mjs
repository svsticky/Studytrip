import test from "node:test";
import assert from "node:assert/strict";
import { config } from "../src/config.js";
import { loadDictionary, createTranslator } from "../src/lib/i18n.js";
import { SignupStatus } from "../src/pages/signup.js";

for (const lang of config.languages) {
  const t = createTranslator(loadDictionary(lang), lang);
  const ctx = { lang, locale: config.locales[lang], t, config };

  test(`${lang}: the opening date reads as past once sign-up is open`, () => {
    const out = String(SignupStatus(ctx, { ...config.signup, url: "https://example.com/form" }));
    assert.ok(out.includes(`<dt>${t("signup.opened")}</dt>`));
    assert.ok(!out.includes(`<dt>${t("signup.opens")}</dt>`));
  });

  test(`${lang}: the opening date reads as upcoming while sign-up is closed`, () => {
    const out = String(SignupStatus(ctx, { ...config.signup, url: null }));
    assert.ok(out.includes(`<dt>${t("signup.opens")}</dt>`));
  });
}
