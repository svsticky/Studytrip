import { html } from "../lib/html.js";
import { formatDateRange } from "../lib/format.js";
import { Section } from "../components/section.js";
import { NextTrip } from "../components/next-trip.js";
import { RecapWall } from "../components/recap.js";
import { Waves } from "../components/deco.js";
import { recapPhotos } from "../recap.js";

const FACTS = ["days", "distance", "uni", "disney"];

// Look back at the 2026 trip to Tokyo: a big photo header with the trip logo,
// the trip in four facts, the photo album and the flight on to 2027.
export function recap(ctx) {
  const dates = formatDateRange("2026-04-11", "2026-04-22", ctx.locale);

  const header = html`<section class="recap-hero" aria-labelledby="page-title">
  <img class="recap-hero__bg" src="/static/recap/group-photo.jpg" alt="" width="1024" height="768" />
  ${Waves("hero")}
  <div class="container recap-hero__inner">
    <div class="recap-hero__text">
      <p class="hand recap-hero__hand">${ctx.t("recap.hand")}</p>
      <h1 class="recap-hero__title" id="page-title">${ctx.t("recap.title")}</h1>
      <p class="recap-hero__dates">${dates}</p>
    </div>
    <img class="recap-hero__logo" src="/static/recap/tokyo-2026-logo.png" alt="${ctx.t("recap.logoAlt")}" width="813" height="466" />
  </div>
</section>`;

  const facts = html`<p class="recap-lead">${ctx.t("recap.intro")}</p>
  <dl class="recap-facts" aria-label="${ctx.t("recap.factsLabel")}">${FACTS.map(
    (id) => html`<div class="recap-facts__item">
      <dt>${ctx.t(`recap.facts.${id}.label`)}</dt>
      <dd>${ctx.t(`recap.facts.${id}.value`)}</dd>
    </div>`
  )}</dl>`;

  const album = html`<p class="hand section__hand">${ctx.t("recap.albumHand")}</p>
  <h2 class="section__title section__title--shadow" id="photos-title">${ctx.t("recap.albumTitle")}</h2>
  ${RecapWall(ctx, recapPhotos.map((p) => p.id), { label: ctx.t("recap.label") })}`;

  return {
    title: ctx.t("recap.pageTitle"),
    overlayHeader: true,
    main: html`${header}
${Section(ctx, { id: "facts", tone: "light", body: facts })}
${Section(ctx, { id: "photos", body: album, headingId: "photos-title" })}
${NextTrip(ctx)}`,
  };
}
