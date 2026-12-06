import { html, attrs } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { icons } from "./icons.js";
import { LangSwitch } from "./lang-switch.js";

// Menu items: sections on home (with a hash) and the separate pages.
const NAV = [
  { key: "programme", page: "home", hash: "programme" },
  { key: "timeline", page: "home", hash: "timeline" },
  { key: "faq", page: "home", hash: "faq" },
  { key: "presentation", page: "presentation" },
  { key: "recap", page: "recap" },
  { key: "signup", page: "signup" },
  { key: "contact", page: "contact" },
];

export function Header(ctx, { overlay = false } = {}) {
  const items = NAV.map(
    (item) => html`<li><a class="nav-link" ${attrs({
      href: pathFor(ctx.lang, item.page, item.hash),
      "aria-current": !item.hash && item.page === ctx.page ? "page" : null,
    })}>${ctx.t(`nav.${item.key}`)}</a></li>`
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
