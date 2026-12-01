import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { recapPhoto } from "../recap.js";
import { Tape } from "./deco.js";

const RecapItem = (ctx, id, { tape = false } = {}) => {
  const p = recapPhoto(id);
  return html`<li class="gallery__item">
      <figure class="polaroid-photo">
        ${tape ? Tape("polaroid") : ""}
        <span class="polaroid-photo__img"><img src="/static/recap/${p.file}" alt="${ctx.t(`recap.photos.${id}.alt`)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async" /></span>
      </figure>
    </li>`;
};

// Polaroid wall of Tokyo 2026 photos: no captions, each photo in its own
// aspect ratio (a column layout instead of the cropped 4:5 grid).
export function RecapWall(ctx, ids, { label }) {
  return html`<ul class="gallery gallery--recap" aria-label="${label}">${ids.map((id, i) => RecapItem(ctx, id, { tape: i % 3 === 0 }))}</ul>`;
}

// Fixed columns for the home teaser: CSS columns balance by height, which
// leaves a column empty with only a few photos.
function RecapColumns(ctx, columns, { label }) {
  return html`<div class="recap-columns" role="group" aria-label="${label}">${columns.map(
    (col, c) => html`<ul class="recap-columns__col">${col.map((id, i) => RecapItem(ctx, id, { tape: i === 0 && c !== 1 }))}</ul>`
  )}</div>`;
}

// Short look back at last year at the bottom of home, linking to the recap page.
export function RecapTeaser(ctx, columns) {
  return html`<section class="section section--cream section--recap-teaser" id="recap" aria-labelledby="recap-title">
  <div class="container">
    <p class="hand section__hand">${ctx.t("recap.hand")}</p>
    <h2 class="section__title section__title--shadow" id="recap-title">${ctx.t("recap.title")}</h2>
    <p class="section__intro">${ctx.t("recap.teaser")}</p>
    ${RecapColumns(ctx, columns, { label: ctx.t("recap.label") })}
    <p class="recap-teaser__more"><a class="text-link" href="${pathFor(ctx.lang, "recap")}">${ctx.t("recap.more")}</a></p>
  </div>
</section>`;
}
