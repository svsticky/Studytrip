import { html } from "../lib/html.js";

// Visibly marked placeholder for anything that isn't known yet.
export function Tbd(ctx, key = "generic") {
  return html`<span class="tbd">${ctx.t(`tbd.${key}`)}</span>`;
}

// The value when it's known, otherwise a placeholder.
export function orTbd(ctx, value, format, key) {
  return value === null || value === undefined ? Tbd(ctx, key) : format(value);
}
