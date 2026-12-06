import { html } from "../lib/html.js";
import { PageHeader } from "../components/page-header.js";
import { ButtonLink } from "../components/button.js";
import { Tape } from "../components/deco.js";

// Slides of the hype drinks, hosted on Google Drive. The page itself only shows
// a cover; the Drive viewer loads in its place once someone asks for it
// (public/js/site.js), so nobody contacts Google Drive just by visiting. The
// button needs JS and a wide screen; the link to Drive always works.
export function presentation(ctx) {
  const { driveId, cover } = ctx.config.presentation;
  const base = `https://drive.google.com/file/d/${driveId}`;

  return {
    title: ctx.t("presentation.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("presentation.eyebrow"), title: ctx.t("presentation.title"), intro: ctx.t("presentation.intro") })}
<section class="section section--light" aria-labelledby="page-title"><div class="container">
  <div class="presentation__card paper-card">
    ${Tape("polaroid")}
    <div class="presentation__frame" data-presentation="${base}/preview" data-title="${ctx.t("presentation.viewer")}">
      <img src="/static/img/${cover}" alt="${ctx.t("presentation.coverAlt")}" width="2160" height="1215" />
      <button class="btn btn--gold presentation__open" type="button" hidden><span>${ctx.t("presentation.open")}</span></button>
    </div>
  </div>
  <div class="presentation__more">
    ${ButtonLink(ctx, { href: `${base}/view`, label: ctx.t("presentation.drive"), variant: "paper", external: true })}
    <p class="note presentation__privacy" hidden>${ctx.t("presentation.privacy")}</p>
  </div>
</div></section>`,
  };
}
