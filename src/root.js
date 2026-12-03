import { html, raw } from "./lib/html.js";
import { pathFor } from "./routes.js";

// dist/index.html: sends you to the language you chose last time, otherwise Dutch.
export function rootPage(config, dicts) {
  const links = config.languages.map(
    (lang) => html`<li><a href="${pathFor(lang, "home")}" hreflang="${lang}" lang="${lang}">${dicts[lang].lang[lang]}</a></li>`
  );
  const script = `(function () {
  var langs = ${JSON.stringify(config.languages)};
  var lang = ${JSON.stringify(config.defaultLang)};
  try {
    var saved = localStorage.getItem("lang");
    if (langs.indexOf(saved) !== -1) lang = saved;
  } catch (err) {
    console.warn("Could not read the saved language, using the default.", err);
  }
  location.replace("/" + lang + "/");
})();`;
  return html`<!doctype html>
<html lang="${config.defaultLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${dicts[config.defaultLang].meta.siteName}</title>
  <noscript><meta http-equiv="refresh" content="0; url=${pathFor(config.defaultLang, "home")}" /></noscript>
  <script>${raw(script)}</script>
</head>
<body>
  <p>${dicts.nl.root.choose} / <span lang="en">${dicts.en.root.choose}</span></p>
  <ul>${links}</ul>
</body>
</html>
`;
}
