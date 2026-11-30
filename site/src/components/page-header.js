import { html } from "../lib/html.js";
import { Tape } from "./deco.js";

// Title block at the top of every page except home.
export function PageHeader(ctx, { eyebrow, title, intro }) {
  return html`<div class="page-header">
  ${Tape("header")}
  <div class="container">
    <p class="eyebrow hand">${eyebrow}</p>
    <h1 class="page-header__title" id="page-title">${title}</h1>
    ${intro ? html`<p class="page-header__intro">${intro}</p>` : ""}
  </div>
</div>`;
}
