import { html, attrs } from "../lib/html.js";
import { formatDate } from "../lib/format.js";
import { orderEvents } from "../lib/timeline.js";
import { Pin, Waves } from "./deco.js";
import { Tbd } from "./tbd.js";

// Pinned, scalloped note with every moment leading up to the trip, linked by a
// dashed line. "Next up" and "done" are set in the browser (site.js), because
// they depend on the day someone visits, not on the day the site was built.
export function Timeline(ctx) {
  const events = orderEvents(ctx.config.timeline);
  if (events.length === 0) return "";

  const tile = (e) =>
    e.date
      ? html`<span class="date-tile"><span class="date-tile__day">${formatDate(e.date, ctx.locale, { day: "numeric" })}</span><span class="date-tile__month">${formatDate(e.date, ctx.locale, { month: "short" }).replace(".", "")}</span></span>`
      : html`<span class="date-tile date-tile--tbd"><span class="date-tile__day">?</span></span>`;

  // Lunch lectures show their host company, or a placeholder until it's known.
  const host = (e) =>
    e.company ? ctx.t("timeline.host", { company: e.company }) : html`<span class="tbd">${ctx.t("timeline.hostTbd")}</span>`;

  const items = events.map(
    (e) => html`<li ${attrs({ class: `timeline__item timeline__item--${e.type}${e.id === "departure" ? " timeline__item--highlight" : ""}`, "data-date": e.date })}>
      ${tile(e)}
      <div class="timeline__body">
        <p class="timeline__meta"><span class="timeline__type">${ctx.t(`timeline.types.${e.type}`)}</span><span class="timeline__badge timeline__badge--next" hidden>${ctx.t("timeline.next")}</span><span class="timeline__badge timeline__badge--past" hidden>${ctx.t("timeline.past")}</span></p>
        <h3 class="timeline__title">${ctx.t(`timeline.events.${e.id}.title`)}${e.type === "lunch" ? html` <span class="timeline__host">${host(e)}</span>` : ""}</h3>
        <p class="timeline__when hand">${e.date ? formatDate(e.date, ctx.locale) : Tbd(ctx, "date")}${e.time ? html`<span class="timeline__time">, ${e.time}</span>` : ""}</p>
      </div>
    </li>`
  );

  return html`<section class="section section--maroon section--note" id="timeline" aria-labelledby="timeline-title">
  ${Waves("note")}
  <div class="container">
    <div class="scallop scallop--timeline">
      ${Pin("left")}${Pin("right")}
      <p class="hand timeline__hand">${ctx.t("timeline.hand")}</p>
      <h2 class="scallop__title" id="timeline-title">${ctx.t("timeline.title")}</h2>
      <p class="timeline__intro">${ctx.t("timeline.intro")}</p>
      <ol class="timeline" aria-label="${ctx.t("timeline.label")}" data-timeline>${items}</ol>
    </div>
  </div>
</section>`;
}
