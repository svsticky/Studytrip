import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDate, formatMoney } from "../lib/format.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { orTbd } from "../components/tbd.js";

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

  const status = (included) =>
    included === null
      ? html`<span class="status status--tbd">${ctx.t("tbd.status")}</span>`
      : html`<span class="status status--${included ? "yes" : "no"}">${ctx.t(included ? "costs.yes" : "costs.no")}</span>`;

  const table = html`<table class="table">
    <caption class="sr-only">${ctx.t("costs.includedCaption")}</caption>
    <thead><tr><th scope="col">${ctx.t("costs.cols.item")}</th><th scope="col">${ctx.t("costs.cols.included")}</th></tr></thead>
    <tbody>${c.items.map((item) => html`<tr><th scope="row">${ctx.t(`costs.items.${item.id}`)}</th><td>${status(item.included)}</td></tr>`)}</tbody>
  </table>
  <p class="note">${ctx.t("costs.questions")} <a class="text-link" href="${pathFor(ctx.lang, "contact")}">${ctx.t("costs.questionsLink")}</a></p>`;

  return {
    title: ctx.t("costs.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("costs.eyebrow"), title: ctx.t("costs.title"), intro: ctx.t("costs.intro") })}
${Section(ctx, { id: "overview", title: ctx.t("costs.summaryTitle"), body: summary })}
${Section(ctx, { id: "included", title: ctx.t("costs.includedTitle"), tone: "light", body: table })}`,
  };
}
