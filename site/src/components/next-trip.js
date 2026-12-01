import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { ButtonLink } from "./button.js";
import { Plane } from "./deco.js";

// End of the recap page: a flight from last year's trip to this year's.
// The route draws itself and the 2027 emblem is stamped on when the block
// scrolls into view (public/js/site.js); without JS or with reduced motion
// everything is simply shown.
export function NextTrip(ctx) {
  const arc = "M8 96 C 120 -20, 280 -20, 392 96";
  return html`<section class="section section--maroon next-trip" id="next-trip" aria-labelledby="next-trip-title" data-next-trip>
  <div class="container next-trip__inner">
    <p class="next-trip__label"><span>${ctx.t("recap.next.label")}</span> <span>TYO → MAD</span></p>
    <h2 class="sr-only" id="next-trip-title">${ctx.t("recap.next.title")}</h2>
    <div class="next-trip__route" aria-hidden="true">
      <span class="next-trip__from"><img src="/static/recap/tokyo-2026-logo.png" alt="" width="813" height="466" /><span class="next-trip__year">2026</span></span>
      <span class="next-trip__flight">
        <svg class="next-trip__arc" viewBox="0 0 400 110" preserveAspectRatio="none" focusable="false">
          <defs><mask id="next-trip-reveal" maskUnits="userSpaceOnUse"><path class="next-trip__reveal" d="${arc}" pathLength="1" /></mask></defs>
          <path class="next-trip__dash" d="${arc}" mask="url(#next-trip-reveal)" />
        </svg>
        ${Plane("next")}
      </span>
      <img class="next-trip__to" src="/static/brand/logo-emblem.png" alt="" width="900" height="801" />
    </div>
    ${ButtonLink(ctx, { href: pathFor(ctx.lang, "home"), label: ctx.t("recap.nextLink"), variant: "pill", arrow: false })}
  </div>
</section>`;
}
