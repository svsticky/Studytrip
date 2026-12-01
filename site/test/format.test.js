import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate, formatDateRange, formatMoney } from "../src/lib/format.js";

const NBSP = " ";

test("dates follow the language", () => {
  assert.equal(formatDate("2027-04-17", "nl-NL"), "17 april 2027");
  assert.equal(formatDate("2027-04-17", "en-GB"), "17 April 2027");
});

test("date ranges follow the language", () => {
  assert.equal(formatDateRange("2027-04-17", "2027-04-26", "nl-NL"), "17–26 april 2027");
  assert.equal(formatDateRange("2027-04-17", "2027-04-26", "en-GB"), "17\u2009–\u200926 April 2027");
});

test("amounts follow the language", () => {
  assert.equal(formatMoney(450, "nl-NL"), `€${NBSP}450,00`);
  assert.equal(formatMoney(450, "en-GB"), "€450.00");
  assert.equal(formatMoney(1234.5, "nl-NL"), `€${NBSP}1.234,50`);
});

test("rejects malformed input loudly", () => {
  assert.throws(() => formatDate("17-04-2027", "nl-NL"));
  assert.throws(() => formatMoney(null, "nl-NL"));
});
