import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDate, formatMoney } from "../lib/format.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { orTbd } from "../components/tbd.js";
import { Tape } from "../components/deco.js";

export function costs(ctx) {
  const c = ctx.config.costs;
  const money = (v) => formatMoney(v, ctx.locale);

  const summary = html`<dl class="price-card receipt">
    <div class="price-card__main">
      <dt>${ctx.t("costs.price")}</dt>
      <dd class="price-card__amount">${orTbd(ctx, c.price, money, "amount")}</dd>
      ${c.price === null ? "" : html`<dd class="price-card__note">${ctx.t("costs.priceNote")}</dd>`}
    </div>
    <div><dt>${ctx.t("costs.deposit")}</dt><dd>${orTbd(ctx, c.deposit, money, "amount")}</dd></div>
    <div><dt>${ctx.t("costs.paymentDeadline")}</dt><dd>${orTbd(ctx, c.paymentDeadline, (d) => formatDate(d, ctx.locale), "date")}</dd></div>
  </dl>`;

  // What's in and what's out, as two pinned paper lists. Items that aren't
  // confirmed yet get a third list, which only appears when there are any.
  const groups = [
    { key: "included", items: c.items.filter((i) => i.included === true), mark: "✓" },
    { key: "excluded", items: c.items.filter((i) => i.included === false), mark: "✕", note: ctx.t("costs.excludedNote") },
    { key: "pending", items: c.items.filter((i) => i.included === null), mark: "?" },
  ].filter((g) => g.items.length > 0);

  const lists = html`<p class="hand section__hand">${ctx.t("costs.hand")}</p>
  <div class="packing">${groups.map(
    (g) => html`<section class="packing__list packing__list--${g.key} paper-card" aria-labelledby="packing-${g.key}">
      ${g.key === "included" ? Tape("card") : ""}
      <h3 class="packing__title" id="packing-${g.key}">${ctx.t(`costs.${g.key}List`)}</h3>
      ${g.note ? html`<p class="packing__note">${g.note}</p>` : ""}
      <ul class="packing__items">${g.items.map(
        (item) => html`<li class="packing__item"><span class="packing__mark" aria-hidden="true">${g.mark}</span>${ctx.t(`costs.items.${item.id}`)}</li>`
      )}</ul>
    </section>`
  )}</div>
  <p class="note">${ctx.t("costs.questions")} <a class="text-link" href="${pathFor(ctx.lang, "contact")}">${ctx.t("costs.questionsLink")}</a></p>`;

  return {
    title: ctx.t("costs.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("costs.eyebrow"), title: ctx.t("costs.title"), intro: ctx.t("costs.intro") })}
${Section(ctx, { id: "overview", title: ctx.t("costs.summaryTitle"), body: summary })}
${Section(ctx, { id: "included", title: ctx.t("costs.includedTitle"), tone: "light", body: lists })}`,
  };
}
