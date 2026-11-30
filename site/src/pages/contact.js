import { html } from "../lib/html.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { orTbd } from "../components/tbd.js";

export function contact(ctx) {
  const { email, instagram } = ctx.config.contact;
  const body = html`<dl class="facts facts--large paper-card">
    <div><dt>${ctx.t("contact.email")}</dt><dd>${orTbd(ctx, email, (e) => html`<a class="text-link" href="mailto:${e}">${e}</a>`)}</dd></div>
    <div><dt>${ctx.t("contact.instagram")}</dt><dd>${orTbd(ctx, instagram, (handle) => html`<a class="text-link" href="https://www.instagram.com/${handle}/" rel="noopener">@${handle}<span class="sr-only"> ${ctx.t("a11y.external")}</span></a>`)}</dd></div>
  </dl>`;
  return {
    title: ctx.t("contact.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("contact.eyebrow"), title: ctx.t("contact.title"), intro: ctx.t("contact.intro") })}
${Section(ctx, { id: "contact-details", body })}`,
  };
}
