import test from "node:test";
import assert from "node:assert/strict";
import { furkanPage } from "../src/furkan.js";
import { config } from "../src/config.js";

test("the /furkan page shows the GIF and stays out of search engines", () => {
  const page = String(furkanPage(config));
  assert.match(page, /<img src="\/static\/img\/easter-egg.gif" alt="[^"]+"/);
  assert.match(page, /<meta name="robots" content="noindex" \/>/);
  assert.match(page, /href="\/nl\/"/);
});
