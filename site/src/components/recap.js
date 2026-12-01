import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { albums, albumPhoto, photoSrc } from "../recap.js";
import { Tape } from "./deco.js";

const alt = (ctx, trip, id) => ctx.t(`recap.trips.${trip}.photos.${id}.alt`);

// Polaroid wall with every photo of one trip: no captions, each photo in its
// own aspect ratio (a column layout instead of a cropped grid).
export function RecapWall(ctx, trip, { label }) {
  const items = albums[trip].photos.map(
    (p, i) => html`<li class="gallery__item">
      <figure class="polaroid-photo">
        ${i % 3 === 0 ? Tape("polaroid") : ""}
        <span class="polaroid-photo__img"><img src="${photoSrc(trip, p)}" alt="${alt(ctx, trip, p.id)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async" /></span>
      </figure>
    </li>`
  );
  return html`<ul class="gallery gallery--recap" aria-label="${label}">${items}</ul>`;
}

// One card per previous trip (config.pastTrips): photo or airport code, year,
// city and country. Trips with an album link to it on the previous trips page.
export function TripCards(ctx) {
  const card = (trip) => {
    const city = ctx.t(`recap.trips.${trip.id}.city`);
    const p = trip.photo ? albumPhoto(trip.id, trip.photo) : null;
    return html`<li class="trip-card paper-card">
      ${p
        ? html`<span class="trip-card__photo"><img src="${photoSrc(trip.id, p)}" alt="${alt(ctx, trip.id, p.id)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async" /></span>`
        : html`<span class="trip-card__photo trip-card__photo--code" aria-hidden="true">${trip.code}</span>`}
      <div class="trip-card__body">
        <p class="trip-card__year">${trip.year} · ${trip.code}</p>
        <h3 class="trip-card__title">${city}</h3>
        <p class="trip-card__country">${ctx.t(`recap.trips.${trip.id}.country`)}</p>
        ${albums[trip.id]
          ? html`<a class="text-link" href="${pathFor(ctx.lang, "recap", trip.id)}">${ctx.t("recap.photosLink")}<span class="sr-only">: ${city} ${trip.year}</span></a>`
          : html`<p><span class="tbd">${ctx.t("tbd.photos")}</span></p>`}
      </div>
    </li>`;
  };
  return html`<ul class="trip-grid" aria-label="${ctx.t("recap.overviewLabel")}">${ctx.config.pastTrips.map(card)}</ul>`;
}

// Previous trips on home: all cards, and a link to the page.
export function PastTrips(ctx) {
  return html`<section class="section section--cream" id="previous" aria-labelledby="previous-title">
  <div class="container">
    <p class="hand section__hand">${ctx.t("recap.homeHand")}</p>
    <h2 class="section__title section__title--shadow" id="previous-title">${ctx.t("recap.title")}</h2>
    <p class="section__intro">${ctx.t("recap.pageIntro")}</p>
    ${TripCards(ctx)}
    <p class="recap-teaser__more"><a class="text-link" href="${pathFor(ctx.lang, "recap")}">${ctx.t("recap.more")}</a></p>
  </div>
</section>`;
}
