import { html } from "../lib/html.js";
import { formatDate, formatDateRange } from "../lib/format.js";
import { Hero } from "../components/hero.js";
import { Section } from "../components/section.js";
import { BoardingPass } from "../components/boarding-pass.js";
import { Tape, Plane } from "../components/deco.js";
import { Tbd } from "../components/tbd.js";
import { Timeline } from "../components/timeline.js";
import { SponsorWall } from "../components/sponsors.js";
import { RecapTeaser } from "../components/recap.js";
import { Faq } from "../components/faq.js";
import { RECAP_TEASER } from "../recap.js";
import { Picture } from "../components/picture.js";

export function home(ctx) {
  const { cities, days } = ctx.config;

  // One line per day: date on the left, what we do (or "to follow") on the right.
  const dayRow = (day) => html`<li class="day-row">
    <span class="day-row__date">
      <span class="day-row__n">${ctx.t("programme.dayLabel", { n: days.indexOf(day) + 1 })}</span>
      <span class="day-row__full">${formatDate(day.date, ctx.locale, { weekday: "short", day: "numeric", month: "short" }).replaceAll(".", "")}</span>
    </span>
    ${day.items.length
      ? html`<ul class="day-row__items">${day.items.map((item) => html`<li>${ctx.t(`programme.items.${item}`)}</li>`)}</ul>`
      : html`<span class="day-row__items">${Tbd(ctx, "programme")}</span>`}
  </li>`;

  // Each city card carries its own part of the programme, so the hero
  // carousel can link straight to #madrid and #valencia.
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
      <ol class="day-list" aria-label="${ctx.t("programme.label", { city: ctx.t(`home.cities.${city.id}.title`) })}">${days.filter((d) => d.city === city.id).map(dayRow)}</ol>
    </article>`
  )}</div>`;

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
${Timeline(ctx)}
${RecapTeaser(ctx, RECAP_TEASER)}
${Faq(ctx)}`,
  };
}
