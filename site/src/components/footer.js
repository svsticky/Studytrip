import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { LangSwitch } from "./lang-switch.js";
import { SponsorStrip } from "./sponsors.js";
import { PhotoCredits } from "./gallery.js";

export function Footer(ctx) {
  return html`<footer class="site-footer">
  ${SponsorStrip(ctx)}
  <div class="site-footer__inner">
    <div class="site-footer__brand">
      <img src="/static/brand/sticky-head-gold.svg" alt="" width="40" height="40" />
      <p>${ctx.t("footer.organiser")}</p>
    </div>
    <ul class="site-footer__links">
      <li><a href="${pathFor(ctx.lang, "contact")}">${ctx.t("footer.contact")}</a></li>
      <li><a href="${pathFor(ctx.lang, "faq")}">${ctx.t("footer.faq")}</a></li>
      <li><a href="${pathFor(ctx.lang, "recap")}">${ctx.t("footer.recap")}</a></li>
    </ul>
    ${LangSwitch(ctx)}
  </div>
  <div class="site-footer__credits">${PhotoCredits(ctx)}</div>
</footer>`;
}
