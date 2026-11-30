import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDate } from "../lib/format.js";
import { ButtonLink } from "./button.js";
import { Tape } from "./deco.js";

// Boarding pass with the route and dates; the stub holds the sign-up button.
export function BoardingPass(ctx) {
  const { trip } = ctx.config;
  const short = (iso) => formatDate(iso, ctx.locale, { day: "numeric", month: "short", year: "numeric" }).replaceAll(".", "");
  const stops = [
    ["AMS", "Amsterdam"],
    ["MAD", "Madrid"],
    ["VLC", "València"],
    ["AMS", "Amsterdam"],
  ];
  const route = stops.map(
    ([code, city], i) => html`${i ? html`<span class="pass__hop" aria-hidden="true"></span>` : ""}<span class="pass__stop"><span class="pass__code">${code}</span><span class="pass__city">${city}</span></span>`
  );
  return html`<article class="pass" aria-label="${ctx.t("ticket.label")}">
  ${Tape("pass")}
  <div class="pass__main">
    <div class="pass__top">
      <img class="pass__logo" src="/static/brand/logo-emblem.png" alt="" width="45" height="40" />
      <span class="pass__class">${ctx.t("ticket.class")}</span>
    </div>
    <p class="pass__route">${route}</p>
    <dl class="pass__details">
      <div><dt>${ctx.t("ticket.passenger")}</dt><dd>${ctx.t("ticket.passengerValue")}</dd></div>
      <div><dt>${ctx.t("ticket.departure")}</dt><dd>${short(trip.start)}</dd></div>
      <div><dt>${ctx.t("ticket.return")}</dt><dd>${short(trip.end)}</dd></div>
      <div><dt>${ctx.t("ticket.seat")}</dt><dd>${ctx.t("ticket.seatValue")}</dd></div>
    </dl>
  </div>
  <div class="pass__stub">
    <span class="pass__boarding">${ctx.t("ticket.boarding")}</span>
    ${ButtonLink(ctx, { href: pathFor(ctx.lang, "signup"), label: ctx.t("hero.cta") })}
    <a class="text-link" href="${pathFor(ctx.lang, "costs")}">${ctx.t("ticket.costs")}</a>
    <span class="pass__barcode" aria-hidden="true"></span>
  </div>
</article>`;
}
