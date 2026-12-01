import { html, attrs } from "../lib/html.js";
import { Tape } from "./deco.js";
import { Picture } from "./picture.js";


// Horizontal carousel of photo cards (photos only, no links). Works without JS
// as a scrollable row; the script adds keyboard, swipe and autoplay (no buttons).
export function Carousel(ctx) {
  const slides = ctx.config.slides;
  const total = slides.length;
  const cards = slides.map((slide, i) => {
    const label = ctx.t(`hero.slides.${slide.id}.label`);
    return html`<div class="carousel__slide${i === 0 ? " is-active" : ""}" role="group" ${attrs({
      "aria-roledescription": ctx.t("hero.slideRole"),
      "aria-label": ctx.t("hero.slideOf", { n: i + 1, total }),
      "data-slide": slide.id,
    })}>
      <figure class="carousel__card polaroid">
        ${Tape("polaroid")}
        ${Picture(ctx, slide.photo, "sm", { className: "carousel__img", eager: i < 2 })}
        <figcaption class="carousel__label">${label}</figcaption>
      </figure>
    </div>`;
  });
  return html`<div class="carousel" data-carousel role="region" ${attrs({
    "aria-roledescription": ctx.t("hero.carouselRole"),
    "aria-label": ctx.t("hero.carousel"),
  })}>
  <div class="carousel__viewport">
    <div class="carousel__track">${cards}</div>
  </div>
  <p class="sr-only" data-carousel-status aria-live="polite" aria-atomic="true"></p>
</div>`;
}
