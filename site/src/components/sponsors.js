import { html } from "../lib/html.js";
import { Tape } from "./deco.js";

export const sponsorLogo = (sponsor) => `/static/sponsors/${sponsor.logo}`;

// One sponsor: logo plus visible name. A link only when there is a URL.
function Sponsor(ctx, sponsor, { className }) {
  const inner = html`${className === "sponsor" ? Tape("polaroid") : ""}<span class="${className}__tile ${className}__tile--${sponsor.tone}"><img class="${className}__logo" src="${sponsorLogo(sponsor)}" alt="${ctx.t("sponsors.logo", { name: sponsor.name })}" width="${sponsor.width}" height="${sponsor.height}" loading="lazy" /></span>
    <span class="${className}__name">${sponsor.name}</span>`;
  return sponsor.url
    ? html`<li><a class="${className}" href="${sponsor.url}" rel="noopener">${inner}<span class="sr-only"> ${ctx.t("a11y.external")}</span></a></li>`
    : html`<li><div class="${className}">${inner}</div></li>`;
}

// Big wall of taped polaroids, for the home page.
export function SponsorWall(ctx) {
  const { sponsors } = ctx.config;
  if (sponsors.length === 0) return "";
  return html`<section class="section section--light section--sponsors" id="sponsors" aria-labelledby="sponsors-title">
  <div class="container">
    <p class="hand section__hand sponsors__hand">${ctx.t("sponsors.hand")}</p>
    <h2 class="section__title section__title--shadow" id="sponsors-title">${ctx.t("sponsors.title")}</h2>
    <p class="section__intro">${ctx.t("sponsors.intro")}</p>
    <ul class="sponsor-wall">${sponsors.map((s) => Sponsor(ctx, s, { className: "sponsor" }))}</ul>
  </div>
</section>`;
}

// Compact logo row for the footer of every page.
export function SponsorStrip(ctx) {
  const { sponsors } = ctx.config;
  if (sponsors.length === 0) return "";
  return html`<div class="sponsor-strip">
  <p class="sponsor-strip__title">${ctx.t("sponsors.footer")}</p>
  <ul class="sponsor-strip__list">${sponsors.map((s) => Sponsor(ctx, s, { className: "sponsor-mini" }))}</ul>
</div>`;
}
