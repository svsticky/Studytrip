import { html, attrs } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { icons } from "./icons.js";
import { Tape } from "./deco.js";
import { Picture } from "./picture.js";


// Horizontal carousel of photo cards. Every card is a link. Works without JS
// as a scrollable row; the script adds arrows, keyboard, swipe and autoplay.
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
      <a class="carousel__card polaroid" href="${pathFor(ctx.lang, slide.link.page, slide.link.hash)}">
        ${Tape("polaroid")}
        ${Picture(ctx, slide.photo, "sm", { className: "carousel__img", eager: i < 2 })}
        <span class="carousel__label">${label}</span>
      </a>
    </div>`;
  });
  return html`<div class="carousel" data-carousel role="region" ${attrs({
    "aria-roledescription": ctx.t("hero.carouselRole"),
    "aria-label": ctx.t("hero.carousel"),
    "data-label-pause": ctx.t("hero.pause"),
    "data-label-play": ctx.t("hero.play"),
  })}>
  <div class="carousel__controls">
    <button class="carousel__btn" type="button" data-carousel-toggle hidden aria-label="${ctx.t("hero.pause")}">
      <span class="carousel__icon-pause">${icons.pause()}</span><span class="carousel__icon-play">${icons.play()}</span>
    </button>
    <button class="carousel__btn" type="button" data-carousel-prev aria-label="${ctx.t("hero.prev")}" hidden>${icons.prev()}</button>
    <button class="carousel__btn" type="button" data-carousel-next aria-label="${ctx.t("hero.next")}" hidden>${icons.next()}</button>
  </div>
  <div class="carousel__viewport">
    <div class="carousel__track">${cards}</div>
  </div>
  <p class="sr-only" data-carousel-status aria-live="polite" aria-atomic="true"></p>
</div>`;
}
