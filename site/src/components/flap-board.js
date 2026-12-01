import { html, attrs } from "../lib/html.js";
import { UNITS, DAY_DIGITS } from "../lib/countdown.js";
import { formatDate } from "../lib/format.js";

// One split-flap cell. Starts blank; the script fills in the digits on load
// without flipping, after that only cells whose character changes flip.
export function Flap(char = "") {
  return html`<span class="flap"><span class="flap__half flap__half--top"><span class="flap__char">${char}</span></span><span class="flap__half flap__half--bottom"><span class="flap__char">${char}</span></span></span>`;
}

// Departure-board countdown. The flaps are hidden from screen readers; they
// get the text in .flapboard__spoken instead, updated once a minute.
export function FlapBoard(ctx) {
  const { trip } = ctx.config;
  const date = formatDate(trip.start, ctx.locale);
  const groups = UNITS.map((unit) => {
    const count = unit === "days" ? DAY_DIGITS : 2;
    return html`<div class="flap-group" data-unit="${unit}">
      <div class="flap-group__cells">${Array.from({ length: count }, () => Flap())}</div>
      <span class="flap-group__label">${ctx.t(`countdown.units.${unit}`)}</span>
    </div>`;
  });
  const words = ctx.t("countdown.done").split(" ").map(
    (word) => html`<span class="flap-word">${[...word].map(() => Flap())}</span>`
  );
  return html`<div class="flapboard" data-countdown ${attrs({
    "data-target": trip.departure,
    "data-done": ctx.t("countdown.done"),
  })}>
  <div class="flapboard__head">
    <span class="flapboard__title">${ctx.t("countdown.title")} <span aria-hidden="true">· ${trip.route.from} → ${trip.route.to}</span></span>
    <span class="flapboard__date">${date}</span>
  </div>
  <div class="flapboard__body" aria-hidden="true">
    <div class="flapboard__digits" data-countdown-digits>${groups}</div>
    <div class="flapboard__message" data-countdown-message hidden>${words}</div>
  </div>
  <p class="sr-only flapboard__spoken" data-countdown-spoken>${ctx.t("countdown.static", { date })}</p>
</div>`;
}
