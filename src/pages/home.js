import { html } from "../lib/html.js";
import { formatDate, formatDateRange } from "../lib/format.js";
import { Hero } from "../components/hero.js";
import { Section } from "../components/section.js";
import { BoardingPass } from "../components/boarding-pass.js";
import { Tape, Plane } from "../components/deco.js";
import { Tbd } from "../components/tbd.js";
import { Timeline } from "../components/timeline.js";
import { SponsorWall } from "../components/sponsors.js";
import { PastTrips } from "../components/recap.js";
import { Faq } from "../components/faq.js";
import { Presentation } from "../components/presentation.js";
import { Picture } from "../components/picture.js";

export function home(ctx) {
  const { cities, programme } = ctx.config;

  // Planned items of one city, in the order of the config.
  const planned = (city) => programme.filter((p) => p.city === city);

  // One line per item: date (or "date to follow") on the left, what on the right.
  const row = (p) => html`<li class="day-row">
    <span class="day-row__date">${p.date ? formatDate(p.date, ctx.locale, { weekday: "short", day: "numeric", month: "short" }).replaceAll(".", "") : Tbd(ctx, "date")}</span>
    <span class="day-row__what">${ctx.t(`programme.items.${p.item}`)}</span>
  </li>`;

  // Each city card carries its own part of the programme. More gets added as
  // it is planned, so a short note follows the cards.
  const cityCards = html`<p class="hand section__hand">${ctx.t("home.citiesHand")}</p>
  <div class="city-grid">${cities.map(
    (city) => html`<article class="city-card paper-card" id="${city.id}" aria-labelledby="${city.id}-title">
      ${Tape("card")}
      ${Picture(ctx, city.card, "sm", { className: "city-card__photo" })}
      <div class="city-card__body">
      <p class="city-card__dates">${formatDateRange(city.from, city.to, ctx.locale, { day: "numeric", month: "long" })}</p>
      <h3 class="city-card__title" id="${city.id}-title">${ctx.t(`home.cities.${city.id}.title`)}</h3>
      <p>${ctx.t(`home.cities.${city.id}.text`)}</p>
      </div>
      <ol class="day-list" aria-label="${ctx.t("programme.label", { city: ctx.t(`home.cities.${city.id}.title`) })}">${planned(city.id).map(row)}</ol>
    </article>`
  )}</div>
  <p class="note">${ctx.t("programme.more")}</p>`;

  const ticket = html`<div class="ticket-intro">
    ${Plane("ticket")}
    <h2 class="section__title section__title--shadow" id="ticket-title">${ctx.t("ticket.title")}</h2>
    <p>${ctx.t("ticket.intro")}</p>
  </div>
  ${BoardingPass(ctx)}`;

  return {
    overlayHeader: true,
    main: html`${Hero(ctx)}
${SponsorWall(ctx)}
${Section(ctx, { id: "ticket", tone: "light", body: ticket, headingId: "ticket-title" })}
${Section(ctx, { id: "programme", title: ctx.t("home.citiesTitle"), intro: ctx.t("home.citiesIntro"), body: cityCards })}
${Presentation(ctx)}
${Timeline(ctx)}
${PastTrips(ctx)}
${Faq(ctx)}`,
  };
}
