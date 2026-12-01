import { html, attrs } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { icons } from "./icons.js";
import { LangSwitch } from "./lang-switch.js";

const NAV = ["home", "programme", "costs", "signup", "faq", "contact"];

export function Header(ctx, { overlay = false } = {}) {
  const items = NAV.map(
    (page) => html`<li><a class="nav-link" ${attrs({
      href: pathFor(ctx.lang, page),
      "aria-current": page === ctx.page ? "page" : null,
    })}>${ctx.t(`nav.${page}`)}</a></li>`
  );
  return html`<header class="site-header${overlay ? " site-header--overlay" : ""}">
  <div class="site-header__inner">
    <a class="brand" href="${pathFor(ctx.lang, "home")}" aria-label="${ctx.t("a11y.home")}">
      <img class="brand__logo" src="/static/brand/logo-emblem.png" alt="" width="45" height="40" />
      <span class="brand__name" aria-hidden="true">${ctx.t("meta.siteName")}</span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="${ctx.t("a11y.mainNav")}">
      <ul class="site-nav__list">${items}</ul>
    </nav>
    <div class="site-header__tools">
      ${LangSwitch(ctx)}
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" hidden>
        <span class="menu-toggle__open">${icons.menu()}</span><span class="menu-toggle__close">${icons.close()}</span>
        <span class="menu-toggle__text">${ctx.t("a11y.menu")}</span>
      </button>
    </div>
  </div>
</header>`;
}
