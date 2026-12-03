import test from "node:test";
import assert from "node:assert/strict";
import { isSnowSeason } from "../src/lib/snow.js";

test("it snows from 24 December through 2 January", () => {
  for (const day of ["2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01", "2027-01-02"]) {
    assert.equal(isSnowSeason(day), true, day);
  }
});

test("it doesn't snow the day before or the day after", () => {
  assert.equal(isSnowSeason("2026-12-23"), false);
  assert.equal(isSnowSeason("2027-01-03"), false);
});

test("it doesn't snow the rest of the year", () => {
  for (const day of ["2026-12-03", "2027-02-01", "2027-04-17", "2027-11-30"]) {
    assert.equal(isSnowSeason(day), false, day);
  }
});
