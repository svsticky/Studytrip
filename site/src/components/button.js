import { html, attrs } from "../lib/html.js";
import { icons } from "./icons.js";

// Link styled as a button: the retro pill, text only. External links keep an
// icon (and a screen reader note) so people know they leave the site.
export function ButtonLink(ctx, { href, label, external = false }) {
  return html`<a class="btn" ${attrs({ href, rel: external ? "noopener" : null })}><span>${label}</span>${
    external ? html`${icons.external()}<span class="sr-only"> ${ctx.t("a11y.external")}</span>` : ""
  }</a>`;
}
