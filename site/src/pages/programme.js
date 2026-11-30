import { html } from "../lib/html.js";
import { formatDate, formatDateRange } from "../lib/format.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { Tbd } from "../components/tbd.js";
import { Picture } from "../components/picture.js";
import { Timeline } from "../components/timeline.js";

export function programme(ctx) {
  const { days, cities } = ctx.config;

  const dayCard = (day) => {
    const n = days.indexOf(day) + 1;
    return html`<li class="day paper-card">
      <div class="day__date" aria-hidden="true">
        <span class="day__num">${formatDate(day.date, ctx.locale, { day: "2-digit" })}</span>
        <span class="day__month">${formatDate(day.date, ctx.locale, { month: "short" }).replace(".", "")}</span>
      </div>
      <div class="day__body">
        <h3 class="day__title"><span class="day__n">${ctx.t("programme.dayLabel", { n })}</span> <span class="day__full">${formatDate(day.date, ctx.locale, { weekday: "long", day: "numeric", month: "long" })}</span></h3>
        ${day.items.length
          ? html`<ul class="day__items">${day.items.map((item) => html`<li>${ctx.t(`programme.items.${item}`)}</li>`)}</ul>`
          : html`<p>${Tbd(ctx, "programme")}</p>`}
      </div>
    </li>`;
  };

  const sections = cities.map((city) =>
    Section(ctx, {
      id: city.id,
      tone: city.id === "valencia" ? "light" : "cream",
      title: ctx.t(`programme.cities.${city.id}`),
      intro: formatDateRange(city.from, city.to, ctx.locale),
      body: html`${Picture(ctx, city.banner, "lg", { className: "city-banner" })}<ol class="days">${days.filter((d) => d.city === city.id).map(dayCard)}</ol>`,
    })
  );

  return {
    title: ctx.t("programme.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("programme.eyebrow"), title: ctx.t("programme.title"), intro: ctx.t("programme.intro") })}
${Timeline(ctx)}
${sections}`,
  };
}
