// Run with: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  timelineSegments,
  todayLocation,
  splitSegment,
  splitAtToday,
  segmentsToPath,
} = require("../js/timeline-path.js");

const centres = [
  { x: 100, y: 100 },
  { x: 500, y: 400 },
  { x: 100, y: 700 },
];

test("one segment into, between and out of the stops", () => {
  const segs = timelineSegments(centres, 900);
  assert.equal(segs.length, 4);
  assert.deepEqual(segs[0].p0, { x: 100, y: 0 });
  assert.deepEqual(segs[1].p0, centres[0]);
  assert.deepEqual(segs[1].p3, centres[1]);
  assert.deepEqual(segs[3].p3, { x: 100, y: 900 });
});

test("every segment leaves straight down and arrives straight from above", () => {
  for (const s of timelineSegments(centres, 900)) {
    assert.equal(s.c1.x, s.p0.x);
    assert.equal(s.c2.x, s.p3.x);
    assert.ok(s.c1.y > s.p0.y);
    assert.ok(s.c2.y < s.p3.y);
  }
});

test("no stops gives no line", () => {
  assert.deepEqual(timelineSegments([], 500), []);
  assert.equal(segmentsToPath([]), "");
});

const dates = ["2026-12-03", "2026-12-15", "2027-03-10"];

test("today before the first event sits on the way in", () => {
  assert.deepEqual(todayLocation(dates, "2026-11-30"), { segment: 0, t: 0.5 });
});

test("today after the last event sits on the way out", () => {
  assert.deepEqual(todayLocation(dates, "2027-05-01"), { segment: 3, t: 0.5 });
});

test("between two events, the position follows the days passed", () => {
  // 3 Dec -> 15 Dec is 12 days; 9 Dec is halfway.
  assert.deepEqual(todayLocation(dates, "2026-12-09"), { segment: 1, t: 0.5 });
});

test("the marker stays clear of the medallions", () => {
  assert.equal(todayLocation(dates, "2026-12-04").t, 0.15);
  // On an event's own day it is still upcoming, so the marker sits just before it.
  assert.deepEqual(todayLocation(dates, "2026-12-15"), { segment: 1, t: 0.85 });
});

test("splitting keeps the curve continuous and its ends", () => {
  const [seg] = timelineSegments(centres, 900).slice(1, 2);
  const [a, b] = splitSegment(seg, 0.3);
  assert.deepEqual(a.p0, seg.p0);
  assert.deepEqual(b.p3, seg.p3);
  assert.deepEqual(a.p3, b.p0);
});

test("split at today covers the whole line once", () => {
  const segs = timelineSegments(centres, 900);
  const { past, future, point } = splitAtToday(segs, { segment: 2, t: 0.5 });
  assert.equal(past.length, 3);
  assert.equal(future.length, 2);
  assert.deepEqual(past.at(-1).p3, point);
  assert.deepEqual(future[0].p0, point);
  assert.deepEqual(future.at(-1).p3, { x: 100, y: 900 });
});

test("path string starts with a move and has one curve per segment", () => {
  const d = segmentsToPath(timelineSegments(centres, 900));
  assert.match(d, /^M100 0/);
  assert.equal(d.match(/C/g).length, 4);
});
