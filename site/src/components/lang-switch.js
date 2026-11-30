import { html, attrs } from "../lib/html.js";
import { pathFor } from "../routes.js";

// "NL / EN": links to the same page in the other language.
export function LangSwitch(ctx) {
  const links = ctx.config.languages.map(
    (lang) => html`<a class="lang-switch__link" ${attrs({
      href: pathFor(lang, ctx.page),
      hreflang: lang,
      lang,
      "data-lang": lang,
      "aria-current": lang === ctx.lang ? "true" : null,
    })}><span aria-hidden="true">${lang.toUpperCase()}</span><span class="sr-only">${ctx.t(`lang.${lang}`)}</span></a>`
  );
  return html`<nav class="lang-switch" aria-label="${ctx.t("a11y.langNav")}">${links[0]}<span class="lang-switch__sep" aria-hidden="true">/</span>${links[1]}</nav>`;
}
