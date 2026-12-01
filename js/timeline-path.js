/* ============================================================
   Timeline line geometry (pure functions, no DOM).
   Loaded before main.js; also loadable in Node for the tests in test/.
   ============================================================ */

// One cubic Bézier per stretch of the line: from the top into the first stop,
// between every pair of stops, and from the last stop to the bottom.
// Every stretch leaves straight down and arrives straight from above, so all
// connections are the same S-curve.
function timelineSegments(centres, height) {
  if (centres.length === 0) return [];
  const points = [{ x: centres[0].x, y: 0 }, ...centres, { x: centres.at(-1).x, y: height }];
  const segments = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const k = (b.y - a.y) / 2;
    segments.push({ p0: a, c1: { x: a.x, y: a.y + k }, c2: { x: b.x, y: b.y - k }, p3: b });
  }
  return segments;
}

// Where "today" sits on the line, as a segment index plus a position t (0–1)
// within it. Segment 0 runs into the first stop, segment i runs from stop i-1
// to stop i, and the last segment runs out of the last stop.
// Between two stops, t is proportional to the days passed between them.
function todayLocation(dates, today) {
  const passed = dates.filter((date) => date < today).length;
  if (passed === 0) return { segment: 0, t: 0.5 };
  if (passed === dates.length) return { segment: dates.length, t: 0.5 };

  const from = Date.parse(dates[passed - 1]);
  const to = Date.parse(dates[passed]);
  const t = (Date.parse(today) - from) / (to - from);
  // Keep the marker clear of the medallions, which cover the line's ends.
  return { segment: passed, t: Math.max(0.15, Math.min(0.85, t)) };
}

// Splits a cubic Bézier at t (de Casteljau), returning the two halves.
function splitSegment(seg, t) {
  const lerp = (a, b) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const a = lerp(seg.p0, seg.c1);
  const b = lerp(seg.c1, seg.c2);
  const c = lerp(seg.c2, seg.p3);
  const d = lerp(a, b);
  const e = lerp(b, c);
  const mid = lerp(d, e);
  return [
    { p0: seg.p0, c1: a, c2: d, p3: mid },
    { p0: mid, c1: e, c2: c, p3: seg.p3 },
  ];
}

// The travelled part and the part still ahead, split at today.
function splitAtToday(segments, location) {
  const [before, after] = splitSegment(segments[location.segment], location.t);
  return {
    past: [...segments.slice(0, location.segment), before],
    future: [after, ...segments.slice(location.segment + 1)],
    point: before.p3,
  };
}

function segmentsToPath(segments) {
  if (segments.length === 0) return "";
  const r = (n) => Math.round(n * 10) / 10;
  const pt = (p) => `${r(p.x)} ${r(p.y)}`;
  return `M${pt(segments[0].p0)}` + segments.map((s) => ` C${pt(s.c1)} ${pt(s.c2)} ${pt(s.p3)}`).join("");
}

if (typeof module !== "undefined") {
  module.exports = { timelineSegments, todayLocation, splitSegment, splitAtToday, segmentsToPath };
}
