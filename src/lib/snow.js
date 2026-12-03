// When it snows on the site. Used in the browser (copied to /static/js/) and in
// the tests. From 24 December up to and including 2 January, every year.
export function isSnowSeason(today) {
  const monthDay = today.slice(5); // "MM-DD" from "YYYY-MM-DD"
  return monthDay >= "12-24" || monthDay <= "01-02";
}
