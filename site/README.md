# Study Trip 2027: bilingual site (NL/EN)

A new version of the study trip site, separate from the current site in the
repo root. Built with a small Node script without dependencies into static
pages per language: `/nl/…` and `/en/…`.

## Commands

Run from this `site/` folder (Node 20+):

```bash
npm run build   # builds into site/dist
npm test        # unit tests + build check (node --test)
npm run serve   # build and serve on http://localhost:8000
```

`/` sends you to the language you chose last time (stored in `localStorage`
when you click NL / EN), otherwise Dutch.

## Where things live

```
src/config.js          Trip facts: dates, countdown target, prices, sign-up link, programme per day
src/i18n/nl.json, en.json   All texts. Both files must have the same keys (a test checks this)
src/routes.js          URL per page per language (aanmelden ↔ sign-up, …); programme, timeline
                       and FAQ are sections on home
src/tokens.js          House colours; generates static/css/tokens.css
src/components/        Reusable parts: header, language switch, hero, carousel, split-flap board, …
src/pages/             One file per page
src/lib/countdown.js   Countdown logic, used both in the browser and in the tests
public/                CSS and browser JS, copied to dist/static/
```

## Filling in placeholders

Anything that is `null` in `src/config.js` shows up on the site as a dashed
"nog niet bekend / not known yet" label. Fill it in there:

- `trip.departure`: countdown target. Now 17 April 2027 00:00 Europe/Amsterdam.
- `signup.url`, `signup.opens`, `signup.deadline`: with a URL, the sign-up page shows the button to the external form.
- `costs.price` (number in euros) and `included: true/false` per item: shown on the ticket on home and in the FAQ.
- `contact.email`, and `contact.formEndpoint`: the Formspree form behind the form on the contact page (messages go to the committee mailbox set in Formspree).
- `timeline`: events leading up to the trip; lunch lectures get a `company`.
- `days[].items`: programme items per day, shown under each city on home; add the text under `programme.items` in both translation files.
- Recap Tokyo 2026 (`/nl/terugblik/`, `/en/recap/`): photos are listed in `src/recap.js` and copied at build time from the current site's `../assets/recap/`. Captions and alt texts are under `recap.photos` in both translation files; `RECAP_TEASER` picks the three photos on home.

Texts that still say "volgt / to follow" are in the translation files.

## Switching the live site over

Not done yet on purpose: the current site (repo root) stays live. To switch,
the Dockerfile needs a Node build stage that runs `node site/build.mjs` and
copies `site/dist` into nginx, and nginx should keep serving the existing
`/index.html` fallback or point `/` to `site/dist/index.html`.
