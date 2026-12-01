// Dates and amounts follow the page language. Dates are calendar days
// (YYYY-MM-DD), formatted in UTC so the day never shifts with the server's zone.

const dayDate = (iso) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error(`Expected a YYYY-MM-DD date, got "${iso}"`);
  return new Date(`${iso}T00:00:00Z`);
};

const LONG = { day: "numeric", month: "long", year: "numeric" };

export function formatDate(iso, locale, options = LONG) {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(dayDate(iso));
}

export function formatDateRange(startIso, endIso, locale, options = LONG) {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).formatRange(
    dayDate(startIso),
    dayDate(endIso)
  );
}

export function formatMoney(amount, locale) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    throw new Error(`Expected an amount in euros, got ${amount}`);
  }
  return new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }).format(amount);
}
