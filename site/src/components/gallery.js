import { html } from "../lib/html.js";
import { photos } from "../photos.js";
import { Picture } from "./picture.js";
import { Tape } from "./deco.js";

// Polaroid wall with all atmosphere photos, captioned with the city.
export function Gallery(ctx) {
  if (photos.length === 0) return "";
  return html`<section class="section section--light section--gallery" id="gallery" aria-labelledby="gallery-title">
  <div class="container">
    <p class="hand section__hand">${ctx.t("gallery.hand")}</p>
    <h2 class="section__title section__title--shadow" id="gallery-title">${ctx.t("gallery.title")}</h2>
    <p class="section__intro">${ctx.t("gallery.intro")}</p>
    <ul class="gallery" aria-label="${ctx.t("gallery.label")}">${photos.map(
      (p, i) => html`<li class="gallery__item">
        <figure class="polaroid-photo">
          ${i % 3 === 0 ? Tape("polaroid") : ""}
          ${Picture(ctx, p.id, "sm", { className: "polaroid-photo__img" })}
          <figcaption class="polaroid-photo__caption">${ctx.t(`programme.cities.${p.city}`)}</figcaption>
        </figure>
      </li>`
    )}</ul>
  </div>
</section>`;
}

// Credits line for the footer: every Unsplash photographer once, linked to
// their Unsplash page. Committee-supplied photos (no `user`) are not listed.
export function PhotoCredits(ctx) {
  const seen = new Map();
  for (const p of photos) if (p.user && !seen.has(p.user)) seen.set(p.user, p.by);
  const links = [...seen].map(
    ([user, name], i) => html`${i ? ", " : ""}<a href="https://unsplash.com/@${user}" rel="noopener" title="${ctx.t("credits.by", { name })}">${name}</a>`
  );
  return html`<p class="photo-credits">${ctx.t("credits.label")} ${links}</p>`;
}
