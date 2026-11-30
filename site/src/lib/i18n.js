import { readFileSync } from "node:fs";

const dir = new URL("../i18n/", import.meta.url);

export function loadDictionary(lang) {
  return JSON.parse(readFileSync(new URL(`${lang}.json`, dir), "utf8"));
}

export function lookup(dict, key) {
  return key.split(".").reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

// Returns t(key, vars). A missing key or variable throws, so the build fails
// loudly instead of shipping an empty or half-translated page.
export function createTranslator(dict, lang) {
  const t = (key, vars) => {
    const value = lookup(dict, key);
    if (typeof value !== "string") throw new Error(`Missing translation "${key}" (${lang})`);
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, (_, name) => {
      if (!(name in vars)) throw new Error(`Missing variable {${name}} for "${key}" (${lang})`);
      return vars[name];
    });
  };
  t.node = (key) => {
    const value = lookup(dict, key);
    if (value === undefined) throw new Error(`Missing translation "${key}" (${lang})`);
    return value;
  };
  return t;
}

// All leaf keys of a dictionary, e.g. "nav.home". Used by the tests to compare languages.
export function leafKeys(node, prefix = "") {
  return Object.entries(node).flatMap(([k, v]) =>
    v !== null && typeof v === "object" ? leafKeys(v, `${prefix}${k}.`) : [`${prefix}${k}`]
  );
}
