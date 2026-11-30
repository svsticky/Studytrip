import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDateRange } from "../lib/format.js";
import { ButtonLink } from "./button.js";
import { Carousel } from "./carousel.js";
import { Picture } from "./picture.js";
import { FlapBoard } from "./flap-board.js";
import { Tape, Swoosh, Plane, Waves } from "./deco.js";

// Full-width hero: photo background that follows the active carousel card,
// heading, intro, CTA and countdown on the left, carousel on the right.
export function Hero(ctx) {
  const { trip, slides } = ctx.config;
  // Decorative copies of the slide photos; the carousel cards carry the alt texts.
  const backgrounds = slides.map((slide, i) =>
    Picture(ctx, slide.photo, "lg", {
      className: `hero__bg-img${i === 0 ? " is-active" : ""}`,
      eager: i === 0,
      decorative: true,
      pictureAttrs: { "data-bg": slide.id },
    })
  );
  return html`<section class="hero" aria-labelledby="hero-title">
  <div class="hero__bg" aria-hidden="true">${backgrounds}</div>
  ${Tape("hero-left")}${Tape("hero-right")}${Waves("hero")}
  <div class="hero__inner">
    <div class="hero__text">
      <h1 class="hero__title" id="hero-title"><span class="hero__title-line">${ctx.t("hero.titleLine1")}</span> <span class="hero__title-line">${ctx.t("hero.titleLine2")}</span></h1>
      <p class="hero__hand">${ctx.t("hero.hand")}${Swoosh()}</p>
      <p class="hero__dates">${formatDateRange(trip.start, trip.end, ctx.locale)}</p>
      <p class="hero__intro">${ctx.t("hero.intro")}</p>
      <div class="hero__cta">${ButtonLink(ctx, { href: pathFor(ctx.lang, "signup"), label: ctx.t("hero.cta") })}</div>
      <div class="hero__board">${Tape("board-left")}${Tape("board-right")}${FlapBoard(ctx)}</div>
    </div>
    <div class="hero__carousel">${Plane("hero")}${Carousel(ctx)}</div>
  </div>
</section>`;
}
