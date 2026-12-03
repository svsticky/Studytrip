import { html } from "./lib/html.js";
import { pathFor } from "./routes.js";

// dist/furkan/index.html: the easter egg GIF on its own page. Not linked from
// anywhere, and kept out of search engines.
export function furkanPage(config) {
  return html`<!doctype html>
<html lang="${config.defaultLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex" />
  <title>Furkan</title>
  <link rel="icon" href="/favicon.ico" />
  <style>
    html, body { margin: 0; height: 100%; background: #000; }
    body { display: grid; place-items: center; }
    img { max-width: 90vw; max-height: 85vh; width: auto; height: auto; }
    a { position: fixed; bottom: 1rem; left: 50%; transform: translateX(-50%); color: #fff; font: 600 1rem system-ui, sans-serif; }
    a:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
  </style>
</head>
<body>
  <img src="/static/img/easter-egg.gif" alt="Furkan's face on a spinning cube" width="296" height="642" />
  <a href="${pathFor(config.defaultLang, "home")}">Terug naar de site</a>
</body>
</html>
`;
}
