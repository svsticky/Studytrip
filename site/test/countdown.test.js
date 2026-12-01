import { test } from "node:test";
import assert from "node:assert/strict";
import { remaining, digits, changedPositions, spokenDuration } from "../src/lib/countdown.js";

const target = Date.parse("2027-04-17T00:00:00+02:00");
const words = {
  nl: { days: { one: "dag", other: "dagen" }, hours: { one: "uur", other: "uur" }, minutes: { one: "minuut", other: "minuten" } },
  en: { days: { one: "day", other: "days" }, hours: { one: "hour", other: "hours" }, minutes: { one: "minute", other: "minutes" } },
};

test("target is midnight in Amsterdam (summer time)", () => {
  assert.equal(new Date(target).toISOString(), "2027-04-16T22:00:00.000Z");
});

test("splits the remaining time into units", () => {
  const now = target - ((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000 + 999);
  assert.deepEqual(remaining(target, now), { done: false, days: 2, hours: 3, minutes: 4, seconds: 5 });
});

test("is done at and after the target, never negative", () => {
  assert.equal(remaining(target, target).done, true);
  assert.deepEqual(remaining(target, target + 5000), { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 });
});

test("digits have a fixed width per unit", () => {
  assert.deepEqual(digits({ days: 7, hours: 3, minutes: 0, seconds: 9 }), { days: "007", hours: "03", minutes: "00", seconds: "09" });
  assert.equal(digits({ days: 1500, hours: 0, minutes: 0, seconds: 0 }).days, "999");
});

test("only changed positions flip", () => {
  assert.deepEqual(changedPositions("138", "137"), [2]);
  assert.deepEqual(changedPositions("100", "099"), [0, 1, 2]);
  assert.deepEqual(changedPositions("05", "05"), []);
  assert.deepEqual(changedPositions("   ", "138"), [0, 1, 2]);
  assert.throws(() => changedPositions("1", "12"));
});

test("a tick from 10:00 to 09:59 only flips the changed digits", () => {
  const before = digits(remaining(target, target - 600_000));
  const after = digits(remaining(target, target - 599_000));
  assert.deepEqual(changedPositions(before.minutes, after.minutes), [0, 1]);
  assert.deepEqual(changedPositions(before.seconds, after.seconds), [0, 1]);
  assert.deepEqual(changedPositions(before.days, after.days), []);
});

test("spoken text per language, with plurals and to the minute", () => {
  const parts = { days: 138, hours: 4, minutes: 1, seconds: 30 };
  assert.equal(spokenDuration(parts, words.nl, "nl-NL"), "138 dagen, 4 uur en 1 minuut");
  assert.equal(spokenDuration(parts, words.en, "en-GB"), "138 days, 4 hours and 1 minute");
  assert.equal(spokenDuration({ days: 1, hours: 0, minutes: 0, seconds: 0 }, words.en, "en-GB"), "1 day");
  assert.equal(spokenDuration({ days: 0, hours: 0, minutes: 0, seconds: 12 }, words.nl, "nl-NL"), "0 minuten");
});
