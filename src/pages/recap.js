import { html } from "../lib/html.js";
import { Section } from "../components/section.js";
import { NextTrip } from "../components/next-trip.js";
import { RecapWall, TripCards } from "../components/recap.js";
import { Waves } from "../components/deco.js";
import { Tbd } from "../components/tbd.js";
import { albums } from "../recap.js";

// Extra bits per trip: the Tokyo logo, and short facts under
// recap.trips.<id>.facts.<fact> in the translation files. A fact listed in
// `unknown` has only a label there; its value shows as "not known yet".
const EXTRAS = {
  tokyo: {
    logo: { src: "/static/recap/tokyo-2026-logo.png", width: 813, height: 466 },
    facts: ["days", "distance", "uni", "disney"],
  },
  istanbul: {
    facts: ["days", "distance", "bosphorus", "blueMosque"],
  },
  hanoi: {
    facts: ["days", "distance", "trainStreet", "lake"],
  },
};

// Previous study trips: a photo header, one card per trip (config.pastTrips),
// then a section with the photo album of every trip that has one, and the
// flight on to 2027.
export function recap(ctx) {
  const header = html`<section class="recap-hero" aria-labelledby="page-title">
  <img class="recap-hero__bg" src="/static/recap/group-photo.jpg" alt="" width="1024" height="768" />
  ${Waves("hero")}
  <div class="container recap-hero__inner">
    <div class="recap-hero__text">
      <p class="hand recap-hero__hand">${ctx.t("recap.pageHand")}</p>
      <h1 class="recap-hero__title" id="page-title">${ctx.t("recap.title")}</h1>
      <p class="recap-hero__intro">${ctx.t("recap.pageIntro")}</p>
    </div>
  </div>
</section>`;

  const tripSection = (trip, i) => {
    const key = `recap.trips.${trip.id}`;
    const extra = EXTRAS[trip.id] ?? {};
    const body = html`<p class="hand section__hand">${trip.year}</p>
  <h2 class="section__title section__title--shadow" id="${trip.id}-title">${ctx.t(`${key}.city`)}, ${ctx.t(`${key}.country`)}</h2>
  <div class="recap-story${extra.logo ? "" : " recap-story--text"}">
    ${extra.logo ? html`<img class="recap-story__logo" src="${extra.logo.src}" alt="${ctx.t("recap.logoAlt")}" width="${extra.logo.width}" height="${extra.logo.height}" />` : ""}
    <p class="recap-lead">${ctx.t(`${key}.intro`)}</p>
  </div>
  ${extra.facts
    ? html`<dl class="recap-facts" aria-label="${ctx.t("recap.factsLabel")}">${extra.facts.map(
        (id) => html`<div class="recap-facts__item">
      <dt>${ctx.t(`${key}.facts.${id}.label`)}</dt>
      <dd>${extra.unknown?.includes(id) ? Tbd(ctx) : ctx.t(`${key}.facts.${id}.value`)}</dd>
    </div>`
      )}</dl>`
    : ""}
  <h3 class="recap-album__title">${ctx.t("recap.albumTitle")}</h3>
  ${RecapWall(ctx, trip.id, { label: ctx.t(`${key}.albumLabel`) })}`;
    return Section(ctx, { id: trip.id, tone: i % 2 ? "light" : "cream", body, headingId: `${trip.id}-title` });
  };

  const withAlbum = ctx.config.pastTrips.filter((trip) => albums[trip.id]);

  return {
    title: ctx.t("recap.pageTitle"),
    overlayHeader: true,
    main: html`${header}
${Section(ctx, { id: "trips", tone: "light", title: ctx.t("recap.overviewTitle"), body: TripCards(ctx) })}
${withAlbum.map(tripSection)}
${NextTrip(ctx)}`,
  };
}
