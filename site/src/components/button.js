import { html, attrs } from "../lib/html.js";
import { icons } from "./icons.js";

// Link styled as a button. variant: "gold" (default), "ghost" or "pill" (retro
// outlined pill with a hard shadow). arrow: false leaves out the arrow icon.
export function ButtonLink(ctx, { href, label, variant = "gold", external = false, className = "", arrow = true }) {
  return html`<a class="btn btn--${variant} ${className}" ${attrs({ href, rel: external ? "noopener" : null })}><span>${label}</span>${
    external ? html`${icons.external()}<span class="sr-only"> ${ctx.t("a11y.external")}</span>` : arrow ? icons.arrow() : ""
  }</a>`;
}
