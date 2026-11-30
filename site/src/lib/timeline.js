// Pure timeline logic, shared by the build and the browser (static/js/timeline.js).

// Dated events sorted by date. Events without a date yet keep their config
// order and go just before the first trip event: everything undated happens
// before departure, so that is where it will end up once it gets a date.
export function orderEvents(events) {
  const dated = events.filter((e) => e.date).sort((a, b) => a.date.localeCompare(b.date));
  const undated = events.filter((e) => !e.date);
  const firstTrip = dated.findIndex((e) => e.type === "trip");
  const at = firstTrip === -1 ? dated.length : firstTrip;
  return [...dated.slice(0, at), ...undated, ...dated.slice(at)];
}

// Which events are over, and which dated one is next, on a given day (YYYY-MM-DD).
// An event counts as over the day after its date.
export function timelineState(dates, today) {
  const past = dates.map((d) => Boolean(d) && d < today);
  const next = dates.findIndex((d) => Boolean(d) && d >= today);
  return { past, next };
}

// Today's date in Amsterdam as YYYY-MM-DD.
export function todayIn(timeZone, now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/* ---------- Winding line geometry ----------
   Ported from the current site's js/timeline-path.js (same S-curves). */

// One cubic Bézier per stretch: from the top into the first stop, between
// every pair of stops, and from the last stop to the bottom. Every stretch
// leaves straight down and arrives straight from above.
export function timelineSegments(centres, height) {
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

// Where today sits on the line: segment i runs into stop i (segment 0 from
// the top, the last one out of the last stop) and t is the position within it.
// Between two dated stops t follows the days; next to an undated stop it's the middle.
export function lineLocation(dates, today) {
  const { next } = timelineState(dates, today);
  if (next === -1) return { segment: dates.length, t: 0.5 };
  if (next === 0) return { segment: 0, t: 0.5 };
  const from = dates[next - 1];
  const to = dates[next];
  if (!from) return { segment: next, t: 0.5 };
  const t = (Date.parse(today) - Date.parse(from)) / (Date.parse(to) - Date.parse(from));
  // Keep the marker clear of the medallions, which cover the line's ends.
  return { segment: next, t: Math.max(0.15, Math.min(0.85, t)) };
}

// Splits a cubic Bézier at t (de Casteljau), returning the two halves.
export function splitSegment(seg, t) {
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
export function splitAtLocation(segments, location) {
  const [before, after] = splitSegment(segments[location.segment], location.t);
  return {
    past: [...segments.slice(0, location.segment), before],
    future: [after, ...segments.slice(location.segment + 1)],
    point: before.p3,
  };
}

export function segmentsToPath(segments) {
  if (segments.length === 0) return "";
  const r = (n) => Math.round(n * 10) / 10;
  const pt = (p) => `${r(p.x)} ${r(p.y)}`;
  return `M${pt(segments[0].p0)}` + segments.map((s) => ` C${pt(s.c1)} ${pt(s.c2)} ${pt(s.p3)}`).join("");
}
