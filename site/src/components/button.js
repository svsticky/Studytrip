import { html, attrs } from "../lib/html.js";
import { icons } from "./icons.js";

// Link styled as a button. variant: "gold" (default) or "ghost".
export function ButtonLink(ctx, { href, label, variant = "gold", external = false, className = "" }) {
  return html`<a class="btn btn--${variant} ${className}" ${attrs({ href, rel: external ? "noopener" : null })}><span>${label}</span>${
    external ? html`${icons.external()}<span class="sr-only"> ${ctx.t("a11y.external")}</span>` : icons.arrow()
  }</a>`;
}
