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

import { timelineSegments, lineLocation, splitAtLocation, segmentsToPath } from "../src/lib/timeline.js";

const centres = [
  { x: 100, y: 100 },
  { x: 500, y: 400 },
  { x: 100, y: 700 },
];

test("one S-curve into, between and out of the stops", () => {
  const segs = timelineSegments(centres, 900);
  assert.equal(segs.length, 4);
  assert.deepEqual(segs[0].p0, { x: 100, y: 0 });
  assert.deepEqual(segs[1].p3, centres[1]);
  assert.deepEqual(segs[3].p3, { x: 100, y: 900 });
  for (const s of segs) {
    assert.equal(s.c1.x, s.p0.x);
    assert.equal(s.c2.x, s.p3.x);
  }
  assert.deepEqual(timelineSegments([], 500), []);
  assert.equal(segmentsToPath([]), "");
});

test("today's place on the line", () => {
  const dates = ["2026-12-03", "2026-12-15", null, "2027-03-10"];
  // Before everything: halfway into the first stop.
  assert.deepEqual(lineLocation(dates, "2026-11-30"), { segment: 0, t: 0.5 });
  // Between two dated stops: proportional to the days, kept off the medallions.
  const mid = lineLocation(dates, "2026-12-09");
  assert.equal(mid.segment, 1);
  assert.ok(Math.abs(mid.t - 0.5) < 0.01);
  assert.equal(lineLocation(dates, "2026-12-04").t, 0.15);
  // After the last date: halfway out of the last stop.
  assert.deepEqual(lineLocation(dates, "2027-05-01"), { segment: 4, t: 0.5 });
});

test("splitting at today keeps the line continuous", () => {
  const segs = timelineSegments(centres, 900);
  const { past, future, point } = splitAtLocation(segs, { segment: 1, t: 0.5 });
  assert.deepEqual(past.at(-1).p3, point);
  assert.deepEqual(future[0].p0, point);
  assert.equal(past.length + future.length, segs.length + 1);
});
