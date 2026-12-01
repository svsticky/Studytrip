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
  // The committee as a crew list: role on top like a badge label, then the name.
  const crew = html`<p class="hand section__hand">${ctx.t("contact.crewHand")}</p>
  <ul class="crew" aria-label="${ctx.t("contact.crewLabel")}">${ctx.config.committee.map(
    (m) => html`<li class="crew__member paper-card">
      <span class="crew__roles">${m.roles.map((role) => html`<span class="crew__role">${ctx.t(`contact.roles.${role}`)}</span>`)}</span>
      <span class="crew__name">${m.name}</span>
    </li>`
  )}</ul>`;
  return {
    title: ctx.t("contact.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("contact.eyebrow"), title: ctx.t("contact.title"), intro: ctx.t("contact.intro") })}
${Section(ctx, { id: "contact-details", body })}
${Section(ctx, { id: "committee", tone: "light", title: ctx.t("contact.crewTitle"), intro: ctx.t("contact.crewIntro"), body: crew })}`,
  };
}
