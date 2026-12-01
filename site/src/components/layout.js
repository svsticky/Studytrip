import { html, raw } from "../lib/html.js";
import { pathFor } from "../routes.js";
import { Header } from "./header.js";
import { Footer } from "./footer.js";
import { formatDate } from "../lib/format.js";

// Full HTML document for one page in one language.
export function Layout(ctx, { title, main, overlayHeader = false }) {
  const alternates = ctx.config.languages.map(
    (lang) => html`<link rel="alternate" hreflang="${lang}" href="${pathFor(lang, ctx.page)}" />`
  );
  const pageTitle = ctx.page === "home" ? ctx.t("meta.pageTitle", { page: ctx.t("hero.title") }) : ctx.t("meta.pageTitle", { page: title });
  return html`<!doctype html>
<html lang="${ctx.lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${pageTitle}</title>
  <meta name="description" content="${ctx.t("meta.description")}" />
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${pathFor(ctx.config.defaultLang, ctx.page)}" />
  <meta name="theme-color" content="#2a0b10" />
  <link rel="icon" href="/favicon.ico" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&family=Gochi+Hand&family=JetBrains+Mono:wght@500;700&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap" />
  <link rel="stylesheet" href="/static/css/tokens.css" />
  <link rel="stylesheet" href="/static/css/site.css" />
  <script>document.documentElement.classList.add("js");</script>
  <script type="module" src="/static/js/site.js"></script>
</head>
<body class="page-${ctx.page}">
  <a class="skip-link" href="#main">${ctx.t("a11y.skip")}</a>
  ${Header(ctx, { overlay: overlayHeader })}
  <main id="main" tabindex="-1">
${main}
  </main>
  ${Footer(ctx)}
  <script type="application/json" id="site-data">${raw(JSON.stringify(clientData(ctx)).replaceAll("<", "\\u003c"))}</script>
</body>
</html>
`;
}

// Strings the browser script needs.
function clientData(ctx) {
  return {
    lang: ctx.lang,
    locale: ctx.locale,
    countdown: {
      words: ctx.t.node("countdown.words"),
      spoken: ctx.t("countdown.spoken"),
      doneSpoken: ctx.t("countdown.doneSpoken"),
      date: formatDate(ctx.config.trip.start, ctx.locale),
    },
    carousel: { slideOf: ctx.t("hero.slideOf") },
  };
}
