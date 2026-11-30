import { html, raw } from "../lib/html.js";

// Collage decorations, after svsticky/Studytrip. All decorative: hidden from
// screen readers, coloured through CSS with the house tokens.

export const Tape = (variant = "") => html`<span class="tape ${variant ? `tape--${variant}` : ""}" aria-hidden="true"></span>`;

export const Pin = (variant = "") =>
  raw(`<svg class="pin ${variant ? `pin--${variant}` : ""}" aria-hidden="true" focusable="false" viewBox="0 0 30 42" width="30" height="42">
  <path class="pin__needle" d="M15 26 L13 41 L15 42 L17 41 Z"/>
  <ellipse class="pin__base" cx="15" cy="24" rx="13" ry="5"/>
  <path class="pin__body" d="M9 6 h12 l-2 16 h-8 z"/>
  <ellipse class="pin__head" cx="15" cy="6" rx="9" ry="5"/>
</svg>`);

// Hand-drawn double underline.
export const Swoosh = () =>
  raw(`<svg class="swoosh" aria-hidden="true" focusable="false" viewBox="0 0 300 30" preserveAspectRatio="none"><path d="M5 18 C 80 8, 180 6, 295 12"/><path d="M30 26 C 110 18, 200 17, 270 21"/></svg>`);

export const Plane = (variant = "") =>
  raw(`<svg class="plane ${variant ? `plane--${variant}` : ""}" aria-hidden="true" focusable="false" viewBox="0 0 240 130">
  <path class="plane__wing" d="M196 54 L222 14 Q230 8 232 18 L226 62 Z"/>
  <path class="plane__wing" d="M150 50 L196 20 Q206 16 204 26 L178 58 Z"/>
  <path class="plane__body" d="M20 82 Q14 66 40 58 L196 50 Q236 52 236 70 Q236 88 196 92 L52 98 Q26 98 20 82 Z"/>
  <path class="plane__glass" d="M28 70 Q38 58 62 60 L58 74 Q40 76 28 70 Z"/>
  <g class="plane__glass"><circle cx="86" cy="68" r="5"/><circle cx="108" cy="67" r="5"/><circle cx="130" cy="66" r="5"/><circle cx="152" cy="65" r="5"/><circle cx="174" cy="64" r="5"/></g>
  <path class="plane__wing" d="M96 80 L178 80 L220 120 Q222 128 210 126 Z"/>
</svg>`);

// Postmark-style wavy lines for corners.
export const Waves = (variant = "") =>
  raw(`<svg class="waves ${variant ? `waves--${variant}` : ""}" aria-hidden="true" focusable="false" viewBox="0 0 300 200">${[20, 50, 80, 110, 140]
    .map((y) => `<path d="M0 ${y} q 25 -14 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0"/>`)
    .join("")}</svg>`);
