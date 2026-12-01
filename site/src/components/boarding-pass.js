import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDate, formatMoney } from "../lib/format.js";
import { orTbd } from "./tbd.js";
import { ButtonLink } from "./button.js";
import { Tape } from "./deco.js";

// Boarding pass with the route, dates, what's in and out of the price, and
// on the stub the price and the sign-up button. Full details stay on the costs page.
export function BoardingPass(ctx) {
  const { trip, costs } = ctx.config;
  // Both lists, so nobody finds out later what they still have to pay for.
  const perks = [
    { key: "included", mark: "✓", items: costs.items.filter((i) => i.included === true) },
    { key: "excluded", mark: "✕", items: costs.items.filter((i) => i.included === false) },
  ].filter((g) => g.items.length > 0);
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
    <div class="pass__perks">${perks.map(
      (g) => html`<div class="pass__perk pass__perk--${g.key}">
        <h3 class="pass__perk-title">${ctx.t(`costs.${g.key}List`)}</h3>
        <ul>${g.items.map((item) => html`<li><span class="pass__mark" aria-hidden="true">${g.mark}</span>${ctx.t(`costs.items.${item.id}`)}</li>`)}</ul>
      </div>`
    )}</div>
  </div>
  <div class="pass__stub">
    <span class="pass__boarding">${ctx.t("ticket.boarding")}</span>
    <p class="pass__price">
      <span class="pass__price-label">${ctx.t("costs.price")}</span>
      <span class="pass__price-amount">${orTbd(ctx, costs.price, (v) => formatMoney(v, ctx.locale), "amount")}</span>
      ${costs.price === null ? "" : html`<span class="pass__price-note">${ctx.t("ticket.priceNote")}</span>`}
    </p>
    ${ButtonLink(ctx, { href: pathFor(ctx.lang, "signup"), label: ctx.t("hero.cta"), variant: "ticket" })}
    <a class="text-link" href="${pathFor(ctx.lang, "costs")}">${ctx.t("ticket.costs")}</a>
    <span class="pass__barcode" aria-hidden="true"></span>
  </div>
</article>`;
}
