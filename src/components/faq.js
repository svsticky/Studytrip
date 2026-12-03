import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDateRange, formatMoney } from "../lib/format.js";
import { Section } from "./section.js";
import { Tape } from "./deco.js";

const QUESTIONS = ["when", "departure", "train", "who", "cost", "payment", "signup", "lottery", "cancel", "documents", "luggage"];

export function FaqList(ctx, ids) {
  if (ids.length === 0) return html`<p class="empty">${ctx.t("faq.empty")}</p>`;
  const vars = {
    range: formatDateRange(ctx.config.trip.start, ctx.config.trip.end, ctx.locale),
    price: formatMoney(ctx.config.costs.price, ctx.locale),
  };
  return html`<div class="faq paper-card">${Tape("card")}${ids.map(
    (id) => html`<details class="faq__item">
      <summary class="faq__q">${ctx.t(`faq.items.${id}.q`)}</summary>
      <div class="faq__a"><p>${ctx.t(`faq.items.${id}.a`, vars)}</p></div>
    </details>`
  )}</div>`;
}

// Frequently asked questions, at the bottom of home.
export function Faq(ctx) {
  const body = html`${FaqList(ctx, QUESTIONS)}
  <p class="note"><a class="text-link" href="${pathFor(ctx.lang, "contact")}">${ctx.t("faq.contactLink")}</a></p>`;
  return Section(ctx, { id: "faq", tone: "light", title: ctx.t("faq.title"), intro: ctx.t("faq.intro"), body });
}
