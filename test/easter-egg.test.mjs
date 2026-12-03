import test from "node:test";
import assert from "node:assert/strict";
import { SECRET, advance } from "../src/lib/easter-egg.js";

const run = (keys) => [...keys].reduce((p, k) => (p === SECRET.length ? p : advance(p, k)), 0);

test("typing sticky completes the sequence", () => {
  assert.equal(run("sticky"), SECRET.length);
});

test("capitals count too (caps lock, shift)", () => {
  assert.equal(run("STICKY"), SECRET.length);
});

test("a wrong key resets progress", () => {
  assert.equal(run("stix"), 0);
  assert.equal(run("sticxy"), 0);
});

test("a repeated first letter still lets the word complete", () => {
  assert.equal(run("ssticky"), SECRET.length);
  assert.equal(run("ststicky"), SECRET.length);
});

test("the word inside other typing still completes it", () => {
  assert.equal(run("hello sticky"), SECRET.length);
});

test("other keys such as arrows don't count as letters", () => {
  assert.equal(advance(0, "ArrowUp"), 0);
});
