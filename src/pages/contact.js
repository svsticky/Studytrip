import { html, attrs } from "../lib/html.js";
import { PageHeader } from "../components/page-header.js";
import { Section } from "../components/section.js";
import { orTbd } from "../components/tbd.js";

// Contact form, posted to Formspree. Works without JS (Formspree then shows
// its own thank-you page); with JS, public/js/site.js sends it in the page.
function ContactForm(ctx) {
  const { email, formEndpoint } = ctx.config.contact;
  const f = (key, vars) => ctx.t(`contact.form.${key}`, vars);
  const field = (id, name, label, control) => html`<div class="field">
      <label class="field__label" for="${id}">${label}</label>
      ${control}
      <p class="field__error" id="${id}-error" data-field-error="${name}" hidden></p>
    </div>`;
  const messages = {
    "data-msg-sending": f("sending"),
    "data-msg-success": f("success"),
    "data-msg-error": f("error", { email }),
    "data-msg-network": f("network", { email }),
    "data-msg-fields": f("fieldsError"),
    "data-msg-field-name": f("errors.name"),
    "data-msg-field-email": f("errors.email"),
    "data-msg-field-message": f("errors.message"),
  };
  return html`<div class="contact-form-wrap">
    <form class="contact-form paper-card" action="${formEndpoint}" method="POST" data-contact-form aria-labelledby="contact-form-title" ${attrs(messages)}>
      <h2 class="contact-form__title" id="contact-form-title">${f("title")}</h2>
      ${field("contact-name", "name", html`${f("name")} <span class="field__optional">${f("optional")}</span>`,
        html`<input class="field__input" id="contact-name" name="name" type="text" autocomplete="name" maxlength="100" aria-describedby="contact-name-error" />`)}
      ${field("contact-email", "email", f("email"),
        html`<input class="field__input" id="contact-email" name="email" type="email" autocomplete="email" required maxlength="200" aria-describedby="contact-email-error" />`)}
      ${field("contact-message", "message", f("message"),
        html`<textarea class="field__input field__input--area" id="contact-message" name="message" rows="6" required maxlength="5000" aria-describedby="contact-message-error"></textarea>`)}
      <input type="hidden" name="_subject" value="${f("subject")}" />
      <div class="field--trap" aria-hidden="true">
        <label for="contact-gotcha">${f("trap")}</label>
        <input id="contact-gotcha" name="_gotcha" type="text" tabindex="-1" autocomplete="off" />
      </div>
      <p class="note contact-form__privacy">${f("privacy")}</p>
      <button class="btn btn--paper" type="submit">${f("submit")}</button>
    </form>
    <p class="contact-form__status" role="status" data-contact-status tabindex="-1" hidden></p>
  </div>`;
}

export function contact(ctx) {
  const { email } = ctx.config.contact;
  const mail = html`<div class="contact-mail">
    <h2 class="contact-mail__title">${ctx.t("contact.form.mailTitle")}</h2>
    <dl class="facts facts--large paper-card">
      <div><dt>${ctx.t("contact.email")}</dt><dd>${orTbd(ctx, email, (e) => html`<a class="text-link" href="mailto:${e}">${e}</a>`)}</dd></div>
    </dl>
  </div>`;
  const body = html`<div class="contact-grid">${ContactForm(ctx)}${mail}</div>`;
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
