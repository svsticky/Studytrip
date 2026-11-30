import { html, attrs } from "../lib/html.js";

// Content section. tone: "cream" (default), "light" (cream-2) or "maroon".
export function Section(ctx, { id, title, intro, tone = "cream", body, headingId }) {
  const hid = headingId ?? (id ? `${id}-title` : null);
  return html`<section class="section section--${tone}" ${attrs({ id, "aria-labelledby": title ? hid : null })}>
  <div class="container">
    ${title ? html`<h2 class="section__title" id="${hid}">${title}</h2>` : ""}
    ${intro ? html`<p class="section__intro">${intro}</p>` : ""}
    ${body}
  </div>
</section>`;
}
