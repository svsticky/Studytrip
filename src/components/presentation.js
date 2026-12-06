import { html } from "../lib/html.js";
import { Section } from "./section.js";
import { ButtonLink } from "./button.js";
import { Tape } from "./deco.js";

// Slides of the hype drinks, hosted on Google Drive. The page itself only shows
// a cover; the Drive viewer loads in its place once someone asks for it
// (public/js/site.js), so nobody contacts Google Drive just by visiting. The
// button needs JS and a wide screen; the link to Drive always works.
export function Presentation(ctx) {
  const { presentation } = ctx.config;
  if (!presentation) return "";
  const base = `https://drive.google.com/file/d/${presentation.driveId}`;

  const body = html`<div class="presentation">
    <div class="presentation__card paper-card">
      ${Tape("polaroid")}
      <div class="presentation__frame" data-presentation="${base}/preview" data-title="${ctx.t("presentation.viewer")}">
        <img src="/static/img/${presentation.cover}" alt="${ctx.t("presentation.coverAlt")}" width="1440" height="810" loading="lazy" />
        <button class="btn btn--gold presentation__open" type="button" hidden><span>${ctx.t("presentation.open")}</span></button>
      </div>
    </div>
    <div class="presentation__more">
      ${ButtonLink(ctx, { href: `${base}/view`, label: ctx.t("presentation.drive"), variant: "paper", external: true })}
      <p class="note presentation__privacy" hidden>${ctx.t("presentation.privacy")}</p>
    </div>
  </div>`;

  return Section(ctx, { id: "presentation", title: ctx.t("presentation.title"), intro: ctx.t("presentation.intro"), tone: "light", body });
}
