import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDateRange } from "../lib/format.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { Tape } from "../components/deco.js";

const QUESTIONS = ["when", "who", "cost", "signup", "documents", "luggage"];
const PRACTICAL = ["time", "money", "language", "power"];

export function FaqList(ctx, ids) {
  if (ids.length === 0) return html`<p class="empty">${ctx.t("faq.empty")}</p>`;
  const vars = { range: formatDateRange(ctx.config.trip.start, ctx.config.trip.end, ctx.locale) };
  return html`<div class="faq paper-card">${Tape("card")}${ids.map(
    (id) => html`<details class="faq__item">
      <summary class="faq__q">${ctx.t(`faq.items.${id}.q`)}</summary>
      <div class="faq__a"><p>${ctx.t(`faq.items.${id}.a`, vars)}</p></div>
    </details>`
  )}</div>`;
}

export function faq(ctx) {
  const practical = html`<ul class="info-grid">${PRACTICAL.map(
    (id) => html`<li class="info-card"><h3 class="info-card__title">${ctx.t(`faq.practical.${id}.title`)}</h3><p>${ctx.t(`faq.practical.${id}.text`)}</p></li>`
  )}</ul>`;
  const questions = html`${FaqList(ctx, QUESTIONS)}
  <p class="note"><a class="text-link" href="${pathFor(ctx.lang, "contact")}">${ctx.t("faq.contactLink")}</a></p>`;

  return {
    title: ctx.t("faq.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("faq.eyebrow"), title: ctx.t("faq.title"), intro: ctx.t("faq.intro") })}
${Section(ctx, { id: "questions", title: ctx.t("faq.questionsTitle"), body: questions })}
${Section(ctx, { id: "practical", title: ctx.t("faq.practicalTitle"), tone: "light", body: practical })}`,
  };
}
