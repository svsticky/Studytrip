import { test } from "node:test";
import assert from "node:assert/strict";
import { orderEvents, timelineState, todayIn } from "../src/lib/timeline.js";

const ev = (id, type, date) => ({ id, type, date });

test("dated events are sorted; undated ones go just before the trip", () => {
  const order = orderEvents([
    ev("return", "trip", "2027-04-26"),
    ev("lunch1", "lunch", null),
    ev("hype", "borrel", "2026-12-03"),
    ev("departure", "trip", "2027-04-17"),
    ev("lunch2", "lunch", null),
    ev("drinks", "borrel", "2027-03-10"),
  ]).map((e) => e.id);
  assert.deepEqual(order, ["hype", "drinks", "lunch1", "lunch2", "departure", "return"]);
});

test("an undated event with `before` goes just before that event", () => {
  const order = orderEvents([
    ev("hype", "borrel", "2026-12-03"),
    { ...ev("lunch2", "lunch", null), before: "drinks" },
    ev("lunch1", "lunch", "2027-02-25"),
    ev("drinks", "borrel", "2027-03-10"),
    ev("departure", "trip", "2027-04-17"),
    { ...ev("lost", "lunch", null), before: "nope" },
  ]).map((e) => e.id);
  assert.deepEqual(order, ["hype", "lunch1", "lunch2", "drinks", "lost", "departure"]);
});

test("without trip events, undated events go last", () => {
  assert.deepEqual(orderEvents([ev("a", "lunch", null), ev("b", "borrel", "2027-01-01")]).map((e) => e.id), ["b", "a"]);
});

test("next is the first dated event today or later; past is before today", () => {
  const dates = ["2026-12-03", "2026-12-15", null, "2027-03-10"];
  assert.deepEqual(timelineState(dates, "2026-11-30"), { past: [false, false, false, false], next: 0 });
  // On the day itself the event is still next, not past.
  assert.deepEqual(timelineState(dates, "2026-12-03"), { past: [false, false, false, false], next: 0 });
  assert.deepEqual(timelineState(dates, "2026-12-04"), { past: [true, false, false, false], next: 1 });
  assert.deepEqual(timelineState(dates, "2027-05-01"), { past: [true, true, false, true], next: -1 });
});

test("today is taken in Amsterdam, not UTC", () => {
  // 23:30 UTC on 2 December is already 3 December in Amsterdam (UTC+1).
  assert.equal(todayIn("Europe/Amsterdam", new Date("2026-12-02T23:30:00Z")), "2026-12-03");
});
