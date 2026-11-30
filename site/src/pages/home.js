import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDate, formatDateRange } from "../lib/format.js";
import { Hero } from "../components/hero.js";
import { Section } from "../components/section.js";
import { BoardingPass } from "../components/boarding-pass.js";
import { Tape, Pin, Waves, Plane } from "../components/deco.js";
import { Tbd } from "../components/tbd.js";
import { SponsorWall } from "../components/sponsors.js";
import { Gallery } from "../components/gallery.js";
import { Picture } from "../components/picture.js";

export function home(ctx) {
  const { cities, keyDates } = ctx.config;

  const cityCards = html`<p class="hand section__hand">${ctx.t("home.citiesHand")}</p>
  <div class="city-grid">${cities.map(
    (city) => html`<article class="city-card paper-card">
      ${Tape("card")}
      ${Picture(ctx, city.card, "sm", { className: "city-card__photo" })}
      <div class="city-card__body">
      <p class="city-card__dates">${formatDateRange(city.from, city.to, ctx.locale, { day: "numeric", month: "long" })}</p>
      <h3 class="city-card__title">${ctx.t(`home.cities.${city.id}.title`)}</h3>
      <p>${ctx.t(`home.cities.${city.id}.text`)}</p>
      <a class="text-link" href="${pathFor(ctx.lang, "programme", city.id)}">${ctx.t("home.cityLink")}<span class="sr-only">: ${ctx.t(`home.cities.${city.id}.title`)}</span></a>
      </div>
    </article>`
  )}</div>`;

  // Key dates on a pinned, scalloped note with tilted date tiles.
  const tile = (iso) =>
    iso
      ? html`<span class="date-tile"><span class="date-tile__day">${formatDate(iso, ctx.locale, { day: "numeric" })}</span><span class="date-tile__month">${formatDate(iso, ctx.locale, { month: "short" }).replace(".", "")}</span></span>`
      : html`<span class="date-tile date-tile--tbd"><span class="date-tile__day">?</span></span>`;
  const note = html`<div class="scallop">
    ${Pin("left")}${Pin("right")}
    <h2 class="scallop__title" id="dates-title">${ctx.t("home.datesTitle")}</h2>
    <ol class="agenda">${keyDates.map(
      (item) => html`<li class="agenda__item${item.id === "departure" ? " agenda__item--highlight" : ""}">
        ${tile(item.date)}
        <div>
          <p class="agenda__what">${ctx.t(`home.keyDates.${item.id}`)}</p>
          <p class="agenda__when hand">${item.date ? formatDate(item.date, ctx.locale) : Tbd(ctx, "date")}</p>
        </div>
      </li>`
    )}</ol>
  </div>`;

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
${Section(ctx, { id: "cities", title: ctx.t("home.citiesTitle"), intro: ctx.t("home.citiesIntro"), body: cityCards })}
${Gallery(ctx)}
<section class="section section--maroon section--note" aria-labelledby="dates-title">${Waves("note")}<div class="container">${note}</div></section>
${Section(ctx, { id: "ticket", tone: "light", body: ticket, headingId: "ticket-title" })}`,
  };
}
