import { html, attrs } from "../lib/html.js";
import { icons } from "./icons.js";

// Link styled as a button, after the button system (Design canvas "Buttons —
// Studiereis 2027"): a pill with an ink border and a hard shadow that lifts on
// hover and stamps in on click.
//   variant "ticket": the sign-up button, at most one per screen. A perforated
//     stub holds a plane, or the external-link icon for links off the site.
//     tone "cream" on dark backgrounds, "wine" (bordeaux) on light ones.
//   variant "gold" (on dark), "paper" (on light) and "ghost" (calm, over photos).
export function ButtonLink(ctx, { href, label, variant = "paper", tone = "wine", external = false }) {
  const cls = variant === "ticket" ? `btn btn--ticket btn--${tone}` : `btn btn--${variant}`;
  const note = external ? html`<span class="sr-only"> ${ctx.t("a11y.external")}</span>` : "";
  const end =
    variant === "ticket"
      ? html`<span class="btn__stub">${external ? icons.external() : icons.takeoff()}</span>`
      : external
        ? icons.external()
        : "";
  return html`<a class="${cls}" ${attrs({ href, rel: external ? "noopener" : null })}><span>${label}</span>${end}${note}</a>`;
}
