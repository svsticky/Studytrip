import { html, raw, attrs } from "../lib/html.js";
import { formatDate } from "../lib/format.js";
import { orderEvents } from "../lib/timeline.js";
import { Picture } from "./picture.js";
import { Tbd } from "./tbd.js";
import { Plane } from "./deco.js";

// Playful winding timeline: round medallions alternating left and right, each
// with a burst behind it and its type running round the edge, joined by a thick
// line that site.js draws between them. The line is gold up to today, with the
// plane marking where we are. "Next up" and "done" are also set in site.js,
// because they depend on the day someone visits, not the day of the build.

const BURSTS = ["rays", "petals", "star"];

// Decorative shapes behind the medallions, coloured with house tokens in CSS.
const burstSvg = (kind) => {
  if (kind === "rays") {
    const rays = Array.from({ length: 28 }, (_, i) => `<rect x="98" y="2" width="4" height="30" rx="2" transform="rotate(${(i * 360) / 28} 100 100)"/>`).join("");
    return `<svg class="tl__burst tl__burst--rays" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${rays}</svg>`;
  }
  if (kind === "petals") {
    return `<svg class="tl__burst tl__burst--petals" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path d="M100 100 L100 8 A92 92 0 0 1 192 100 Z"/><path d="M100 100 L8 100 A92 92 0 0 1 100 8 Z" class="tl__burst-alt"/><path d="M100 100 L192 100 A92 92 0 0 1 100 192 Z" class="tl__burst-alt"/></svg>`;
  }
  return `<svg class="tl__burst tl__burst--star" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path d="M100 4 L118 82 L196 100 L118 118 L100 196 L82 118 L4 100 L82 82 Z"/></svg>`;
};

const sparkle = `<svg class="tl__sparkle" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M20 0 C22 14 26 18 40 20 C26 22 22 26 20 40 C18 26 14 22 0 20 C14 18 18 14 20 0 Z"/></svg>`;

const icons = {
  borrel: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10h16l-2 18a6 6 0 0 1-12 0z"/><path d="M22 34v16M16 50h12"/><path d="M36 14h16l-2 18a6 6 0 0 1-12 0z"/><path d="M44 38v14M38 52h12"/><path d="M15 20h14M37 24h14"/></svg>`,
  lunch: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="10" width="44" height="28" rx="2"/><path d="M18 30l8-8 6 5 10-10"/><path d="M32 38v10M22 54l10-6 10 6"/></svg>`,
  trip: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" fill="currentColor"><path d="M6 36l52-14-4 8-30 10 6 14-8 2-8-14-8 2z"/></svg>`,
};

// Type label running round the top of the medallion.
const ring = (id, label) =>
  raw(`<svg class="tl__ring" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><path id="tl-ring-${id}" d="M 100 100 m -86 0 a 86 86 0 1 1 172 0 a 86 86 0 1 1 -172 0"/></defs><text><textPath href="#tl-ring-${id}" startOffset="2%">${label} •</textPath></text></svg>`);

export function Timeline(ctx) {
  const events = orderEvents(ctx.config.timeline);
  if (events.length === 0) return "";

  const items = events.map((e, i) => {
    const side = i % 2 === 0 ? "left" : "right";
    const type = ctx.t(`timeline.types.${e.type}`);
    const host = e.type === "lunch" ? (e.company ? ctx.t("timeline.host", { company: e.company }) : html`<span class="tbd">${ctx.t("timeline.hostTbd")}</span>`) : "";
    return html`<li ${attrs({ class: `tl__item tl__item--${side} tl__item--${e.type}`, "data-date": e.date })}>
      <div class="tl__medallion">
        ${raw(burstSvg(BURSTS[i % BURSTS.length]))}
        <div class="tl__circle">${e.photo ? Picture(ctx, e.photo, "sm", { className: "tl__photo", decorative: true }) : raw(`<span class="tl__icon">${icons[e.type]}</span>`)}</div>
        ${ring(e.id, type.toUpperCase())}
        ${raw(sparkle)}
      </div>
      <div class="tl__body">
        <p class="tl__meta"><span class="sr-only">${type}: </span><span class="tl__badge tl__badge--next" hidden>${ctx.t("timeline.next")}</span><span class="tl__badge tl__badge--past" hidden>${ctx.t("timeline.past")}</span></p>
        <p class="tl__date">${e.date ? formatDate(e.date, ctx.locale, { day: "numeric", month: "long" }) : Tbd(ctx, "date")}</p>
        <h3 class="tl__title">${ctx.t(`timeline.events.${e.id}.title`)}</h3>
        ${e.date || e.time || host ? html`<p class="tl__details">${e.date ? formatDate(e.date, ctx.locale, { year: "numeric" }) : ""}${e.time ? html` · ${e.time}` : ""}${host ? html` ${host}` : ""}</p>` : ""}
      </div>
    </li>`;
  });

  return html`<section class="section section--light section--timeline" id="timeline" aria-labelledby="timeline-title">
  <div class="container">
    <p class="hand section__hand">${ctx.t("timeline.hand")}</p>
    <h2 class="section__title section__title--shadow" id="timeline-title">${ctx.t("timeline.title")}</h2>
    <p class="section__intro">${ctx.t("timeline.intro")}</p>
    <div class="tl" data-timeline>
      ${Plane("timeline")}
      <ol class="tl__list" aria-label="${ctx.t("timeline.label")}">${items}</ol>
    </div>
  </div>
</section>`;
}
