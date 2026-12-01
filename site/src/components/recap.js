import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { recapPhoto } from "../recap.js";
import { Tape } from "./deco.js";

// Polaroid wall of Tokyo 2026 photos. Same look as the atmosphere gallery.
export function RecapWall(ctx, ids, { label }) {
  return html`<ul class="gallery gallery--recap" aria-label="${label}">${ids.map((id, i) => {
    const p = recapPhoto(id);
    return html`<li class="gallery__item">
      <figure class="polaroid-photo">
        ${i % 3 === 0 ? Tape("polaroid") : ""}
        <span class="polaroid-photo__img"><img src="/static/recap/${p.file}" alt="${ctx.t(`recap.photos.${id}.alt`)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async" /></span>
        <figcaption class="polaroid-photo__caption">${ctx.t(`recap.photos.${id}.caption`)}</figcaption>
      </figure>
    </li>`;
  })}</ul>`;
}

// Short look back at last year at the bottom of home, linking to the recap page.
export function RecapTeaser(ctx, ids) {
  return html`<section class="section section--cream section--recap-teaser" id="recap" aria-labelledby="recap-title">
  <div class="container">
    <p class="hand section__hand">${ctx.t("recap.hand")}</p>
    <h2 class="section__title section__title--shadow" id="recap-title">${ctx.t("recap.title")}</h2>
    <p class="section__intro">${ctx.t("recap.teaser")}</p>
    ${RecapWall(ctx, ids, { label: ctx.t("recap.label") })}
    <p class="recap-teaser__more"><a class="text-link" href="${pathFor(ctx.lang, "recap")}">${ctx.t("recap.more")}</a></p>
  </div>
</section>`;
}
