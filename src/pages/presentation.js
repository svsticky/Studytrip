import { html } from "../lib/html.js";
import { PageHeader } from "../components/page-header.js";
import { ButtonLink } from "../components/button.js";
import { Tape } from "../components/deco.js";

// Slides of the hype drinks, hosted on Google Drive. The Drive viewer loads with
// the page, over a cover that shows until it is ready. On small screens, where
// the viewer is too small to read, the CSS hides it; because it is lazy, it then
// isn't loaded either and the cover and the link to Drive remain.
export function presentation(ctx) {
  const { driveId, cover } = ctx.config.presentation;
  const base = `https://drive.google.com/file/d/${driveId}`;

  return {
    title: ctx.t("presentation.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("presentation.eyebrow"), title: ctx.t("presentation.title"), intro: ctx.t("presentation.intro") })}
<section class="section section--light" aria-labelledby="page-title"><div class="container">
  <div class="presentation__card paper-card">
    ${Tape("polaroid")}
    <div class="presentation__frame">
      <img src="/static/img/${cover}" alt="${ctx.t("presentation.coverAlt")}" width="2160" height="1215" />
      <iframe src="${base}/preview" title="${ctx.t("presentation.viewer")}" loading="lazy" allowfullscreen></iframe>
    </div>
  </div>
  <div class="presentation__more">
    ${ButtonLink(ctx, { href: `${base}/view`, label: ctx.t("presentation.drive"), variant: "paper", external: true })}
    <p class="note presentation__privacy">${ctx.t("presentation.privacy")}</p>
  </div>
</div></section>`,
  };
}
