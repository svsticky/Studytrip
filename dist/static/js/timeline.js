// Pure timeline logic, shared by the build and the browser (static/js/timeline.js).

// Dated events sorted by date. Events without a date yet keep their config
// order and go just before the event named in `before`, or else just before
// the first trip event: everything undated happens before departure, so that
// is where it will end up once it gets a date.
export function orderEvents(events) {
  const out = events.filter((e) => e.date).sort((a, b) => a.date.localeCompare(b.date));
  for (const e of events.filter((e) => !e.date)) {
    let at = e.before ? out.findIndex((x) => x.id === e.before) : -1;
    if (at === -1) at = out.findIndex((x) => x.type === "trip");
    if (at === -1) at = out.length;
    out.splice(at, 0, e);
  }
  return out;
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
