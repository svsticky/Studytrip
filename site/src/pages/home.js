import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDateRange } from "../lib/format.js";
import { Hero } from "../components/hero.js";
import { Section } from "../components/section.js";
import { BoardingPass } from "../components/boarding-pass.js";
import { Tape, Plane } from "../components/deco.js";
import { Timeline } from "../components/timeline.js";
import { SponsorWall } from "../components/sponsors.js";
import { RecapTeaser } from "../components/recap.js";
import { RECAP_TEASER } from "../recap.js";
import { Picture } from "../components/picture.js";

export function home(ctx) {
  const { cities } = ctx.config;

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
${Section(ctx, { id: "cities", title: ctx.t("home.citiesTitle"), intro: ctx.t("home.citiesIntro"), body: cityCards })}
${Timeline(ctx)}
${RecapTeaser(ctx, RECAP_TEASER)}`,
  };
}
