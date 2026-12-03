// Pure countdown logic, shared by the browser (static/js/countdown.js) and the tests.

export const UNITS = ["days", "hours", "minutes", "seconds"];
export const DAY_DIGITS = 3;

export function remaining(targetMs, nowMs) {
  const diff = targetMs - nowMs;
  const total = Math.max(0, Math.floor(diff / 1000));
  return {
    done: diff <= 0,
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}

// Fixed-width digit strings per unit, so the board never changes size.
export function digits(parts) {
  return {
    days: String(Math.min(parts.days, 10 ** DAY_DIGITS - 1)).padStart(DAY_DIGITS, "0"),
    hours: String(parts.hours).padStart(2, "0"),
    minutes: String(parts.minutes).padStart(2, "0"),
    seconds: String(parts.seconds).padStart(2, "0"),
  };
}

// Positions where two equally long strings differ: only those flaps flip.
export function changedPositions(before, after) {
  if (before.length !== after.length) throw new Error("Digit strings must have the same length");
  return [...after].flatMap((ch, i) => (ch === before[i] ? [] : [i]));
}

// Text for screen readers, to the minute: "138 dagen, 4 uur en 12 minuten".
export function spokenDuration(parts, words, locale) {
  const pieces = ["days", "hours", "minutes"]
    .filter((unit) => parts[unit] > 0)
    .map((unit) => `${parts[unit]} ${parts[unit] === 1 ? words[unit].one : words[unit].other}`);
  if (pieces.length === 0) pieces.push(`0 ${words.minutes.other}`);
  return new Intl.ListFormat(locale, { style: "long", type: "conjunction" }).format(pieces);
}
