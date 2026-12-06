import { html } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { formatDate } from "../lib/format.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { ButtonLink } from "../components/button.js";
import { orTbd } from "../components/tbd.js";
import { Tape } from "../components/deco.js";

// Sign-up happens in an external form; this page explains the steps and links
// to it. Without a URL it shows the "not open yet" state.
export function SignupStatus(ctx, signup) {
  const date = (d) => formatDate(d, ctx.locale);
  const facts = html`<dl class="facts">
    <div><dt>${ctx.t(signup.url ? "signup.opened" : "signup.opens")}</dt><dd>${orTbd(ctx, signup.opens, date, "date")}${signup.opens && signup.opensTime ? `, ${signup.opensTime}` : ""}</dd></div>
    <div><dt>${ctx.t("signup.deadline")}</dt><dd>${orTbd(ctx, signup.deadline, date, "date")}${signup.deadline && signup.deadlineTime ? `, ${signup.deadlineTime}` : ""}</dd></div>
  </dl>`;
  if (!signup.url) {
    return html`<div class="status-card status-card--closed paper-card" data-signup-state="closed">
      ${Tape("card")}
      <h2 class="status-card__title" id="signup-status">${ctx.t("signup.closedTitle")}</h2>
      <p>${ctx.t("signup.closedText")}</p>
      ${facts}
    </div>`;
  }
  // Open: the form gets its own box, the dates sit next to it.
  return html`<div class="signup-grid">
    <div class="status-card status-card--open paper-card" data-signup-state="open">
      ${Tape("card")}
      <h2 class="status-card__title" id="signup-status">${ctx.t("signup.formTitle")}</h2>
      <p>${ctx.t("signup.formText")}</p>
      ${ButtonLink(ctx, { href: signup.url, label: ctx.t("signup.button"), variant: "ticket", external: true })}
      <p class="note">${ctx.t("signup.privacy")}</p>
    </div>
    <div class="status-card signup-dates paper-card">
      <h3 class="status-card__title">${ctx.t("signup.datesTitle")}</h3>
      ${facts}
    </div>
  </div>`;
}

export function signup(ctx) {
  const steps = html`<ol class="steps">
    <li><a class="text-link" href="${pathFor(ctx.lang, "home", "ticket")}">${ctx.t("signup.steps.read")}</a></li>
    <li>${ctx.t("signup.steps.prepare")}</li>
    <li>${ctx.t("signup.steps.form")}</li>
    <li>${ctx.t("signup.steps.next")}</li>
  </ol>
  <p class="note"><a class="text-link" href="${pathFor(ctx.lang, "home", "faq")}">${ctx.t("signup.faqHint")}</a></p>`;

  return {
    title: ctx.t("signup.title"),
    main: html`${PageHeader(ctx, { eyebrow: ctx.t("signup.eyebrow"), title: ctx.t("signup.title"), intro: ctx.t("signup.intro") })}
<section class="section section--cream" aria-labelledby="signup-status"><div class="container">${SignupStatus(ctx, ctx.config.signup)}</div></section>
${Section(ctx, { id: "steps", title: ctx.t("signup.stepsTitle"), tone: "light", body: steps })}`,
  };
}
