import test from "node:test";
import assert from "node:assert/strict";
import { SECRET, advance } from "../src/lib/easter-egg.js";

const run = (keys) => [...keys].reduce((p, k) => (p === SECRET.length ? p : advance(p, k)), 0);

test("typing furkan completes the sequence", () => {
  assert.equal(run("furkan"), SECRET.length);
});

test("capitals count too (caps lock, shift)", () => {
  assert.equal(run("FURKAN"), SECRET.length);
  assert.equal(run("Furkan"), SECRET.length);
});

test("a wrong key resets progress", () => {
  assert.equal(run("furx"), 0);
  assert.equal(run("furkxn"), 0);
});

test("a repeated first letter still lets the word complete", () => {
  assert.equal(run("ffurkan"), SECRET.length);
  assert.equal(run("fufurkan"), SECRET.length);
});

test("the word inside other typing still completes it", () => {
  assert.equal(run("hoi furkan"), SECRET.length);
});

test("the old word no longer works", () => {
  assert.equal(run("sticky"), 0);
});

test("other keys such as arrows don't count as letters", () => {
  assert.equal(advance(0, "ArrowUp"), 0);
});
