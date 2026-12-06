import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { build } from "../build.mjs";
import { config } from "../src/config.js";
import { PAGES, fileFor } from "../src/routes.js";
import { versionAssets } from "../src/lib/asset-version.js";

const inTempDir = (run) => {
  const dir = mkdtempSync(join(tmpdir(), "studytrip-"));
  try {
    return run(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
};

test("every page and script loads CSS and JS with the same version", () => {
  inTempDir((dir) => {
    build(dir);
    const versions = new Set();
    const collect = (text, pattern) => {
      const found = [...text.matchAll(pattern)];
      assert.ok(found.length > 0);
      for (const [url, query] of found) {
        assert.match(query, /^\?v=[0-9a-f]{10}$/, url);
        versions.add(query);
      }
    };
    for (const lang of config.languages) {
      for (const page of PAGES) {
        collect(readFileSync(join(dir, fileFor(lang, page)), "utf8"), /"\/static\/(?:css|js)\/[^"?]+([^"]*)"/g);
      }
    }
    collect(readFileSync(join(dir, "static/js/site.js"), "utf8"), /from "\.\/[^"?]+([^"]*)"/g);
    assert.equal(versions.size, 1);
  });
});

test("the version changes when CSS or JS changes, and only then", () => {
  const pageFor = (css, js) =>
    inTempDir((dir) => {
      const files = {
        "static/css/site.css": css,
        "static/js/site.js": `import { a } from "./a.js";\n`,
        "static/js/a.js": js,
        "nl/index.html": `<link rel="stylesheet" href="/static/css/site.css" />`,
      };
      for (const [file, content] of Object.entries(files)) {
        mkdirSync(dirname(join(dir, file)), { recursive: true });
        writeFileSync(join(dir, file), content);
      }
      versionAssets(dir);
      return readFileSync(join(dir, "nl/index.html"), "utf8");
    });
  assert.equal(pageFor("a{}", "1"), pageFor("a{}", "1"));
  assert.notEqual(pageFor("a{}", "1"), pageFor("b{}", "1"));
  assert.notEqual(pageFor("a{}", "1"), pageFor("a{}", "2"));
});
