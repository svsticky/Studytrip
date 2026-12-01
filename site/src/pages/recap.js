import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDateRange } from "../lib/format.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { ButtonLink } from "../components/button.js";
import { RecapWall } from "../components/recap.js";
import { recapPhotos } from "../recap.js";

// Look back at the 2026 trip to Tokyo.
export function recap(ctx) {
  const dates = formatDateRange("2026-04-11", "2026-04-22", ctx.locale);
  const body = html`<div class="recap-intro">
    <img class="recap-intro__logo" src="/static/recap/tokyo-2026-logo.png" alt="${ctx.t("recap.logoAlt")}" width="813" height="466" />
    <p>${ctx.t("recap.intro")}</p>
  </div>
  ${RecapWall(ctx, recapPhotos.map((p) => p.id), { label: ctx.t("recap.label") })}
  <div class="recap-next">
    <p class="hand section__hand">${ctx.t("recap.nextHand")}</p>
    ${ButtonLink(ctx, { href: pathFor(ctx.lang, "home"), label: ctx.t("recap.nextLink") })}
  </div>`;
  return {
    title: ctx.t("recap.pageTitle"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("recap.eyebrow"), title: ctx.t("recap.title"), intro: dates })}
${Section(ctx, { id: "photos", body })}`,
  };
}
