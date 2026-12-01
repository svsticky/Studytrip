import { test, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "../build.mjs";
import { PAGES, pathFor, fileFor } from "../src/routes.js";
import { config } from "../src/config.js";
import { loadDictionary, createTranslator } from "../src/lib/i18n.js";
import { SignupStatus } from "../src/pages/signup.js";
import { FaqList } from "../src/components/faq.js";
import { tokens } from "../src/tokens.js";
import { photos, cropRect } from "../src/photos.js";
import { formatMoney } from "../src/lib/format.js";

let out;
before(() => {
  out = build(mkdtempSync(join(tmpdir(), "studytrip-site-")));
});
const read = (lang, page) => readFileSync(join(out, fileFor(lang, page)), "utf8");

test("every page exists in both languages with the right lang attribute", () => {
  for (const lang of config.languages) {
    for (const page of PAGES) assert.match(read(lang, page), new RegExp(`<html lang="${lang}">`), `${lang}/${page}`);
  }
});

test("the language switch links to the same page in the other language", () => {
  for (const page of PAGES) {
    const html = read("nl", page);
    assert.ok(html.includes(`href="${pathFor("en", page)}" hreflang="en"`), page);
    assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${pathFor("en", page)}"`), page);
  }
});

test("NL / EN are shown as text, the current one marked", () => {
  const html = read("en", "signup");
  assert.match(html, /<span aria-hidden="true">NL<\/span>/);
  assert.match(html, /data-lang="en" aria-current="true"/);
});

test("the active nav item is marked", () => {
  assert.match(read("nl", "signup"), /href="\/nl\/aanmelden\/" aria-current="page"/);
});

test("the nav links to the programme, timeline and FAQ on home, and the other pages", () => {
  for (const lang of config.languages) for (const page of PAGES) {
    const html = read(lang, page);
    const nav = html.slice(html.indexOf('<nav class="site-nav"'), html.indexOf("</nav>"));
    for (const hash of ["programme", "timeline", "faq"]) assert.ok(nav.includes(`href="${pathFor(lang, "home", hash)}"`), `${lang}/${page}: ${hash}`);
    for (const p of ["recap", "signup", "contact"]) assert.ok(nav.includes(`href="${pathFor(lang, p)}"`), `${lang}/${page}: ${p}`);
  }
  // Every hash the nav links to exists on home.
  for (const id of ["programme", "timeline", "faq"]) assert.match(read("nl", "home"), new RegExp(`id="${id}"`));
});

test("costs, programme and FAQ are no longer separate pages", () => {
  assert.deepEqual(PAGES, ["home", "signup", "contact", "recap"]);
  for (const lang of config.languages) for (const page of PAGES) {
    assert.doesNotMatch(read(lang, page), /href="\/(nl|en)\/(kosten|costs|programma|programme|faq)\//, `${lang}/${page}`);
  }
});

test("the countdown board has units and end text in the page language", () => {
  const nlHome = read("nl", "home");
  const enHome = read("en", "home");
  assert.match(nlHome, /data-done="WE ZIJN ONDERWEG"/);
  assert.match(enHome, /data-done="WE&#39;RE ON OUR WAY"/);
  assert.match(nlHome, /flap-group__label">dagen</);
  assert.match(enHome, /flap-group__label">days</);
  assert.match(nlHome, /data-target="2027-04-17T00:00:00\+02:00"/);
});

test("dates are formatted per language", () => {
  assert.ok(read("nl", "home").includes("17–26 april 2027"));
  assert.ok(read("en", "home").includes("17\u2009–\u200926 April 2027"));
});

test("no unreplaced {variables} end up on a page", () => {
  for (const lang of config.languages) for (const page of PAGES) assert.doesNotMatch(read(lang, page).replace(/<script[\s\S]*?<\/script>/g, ""), /\{\w+\}/, `${lang}/${page}`);
});

test("CSS uses no colour literals outside the tokens", () => {
  const css = readFileSync(join(out, "static/css/site.css"), "utf8");
  assert.deepEqual(css.match(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/gi) ?? [], []);
  const generated = readFileSync(join(out, "static/css/tokens.css"), "utf8");
  for (const [name, value] of Object.entries(tokens)) assert.ok(generated.includes(`--${name}: ${value};`));
});

test("root page redirects to the saved or default language", () => {
  const html = readFileSync(join(out, "index.html"), "utf8");
  assert.match(html, /localStorage\.getItem\("lang"\)/);
  assert.match(html, /url=\/nl\//);
});

test("every photo exists in both sizes as WebP and JPG", () => {
  for (const p of photos) for (const size of ["lg", "sm"]) for (const ext of ["webp", "jpg"]) {
    assert.ok(existsSync(join(out, `static/photos/${p.id}-${size}.${ext}`)), `${p.id}-${size}.${ext}`);
  }
});

test("photos: alt text per language, webp source, lazy below the fold", () => {
  const nlHome = read("nl", "home");
  const enHome = read("en", "home");
  const nl = loadDictionary("nl");
  const en = loadDictionary("en");
  const used = [...config.slides.map((s) => s.photo), ...config.cities.map((c) => c.card)];
  for (const id of used) {
    assert.ok(nlHome.includes(`alt="${nl.photos[id].alt}"`), `nl alt ${id}`);
    assert.ok(enHome.includes(`alt="${en.photos[id].alt.replaceAll("'", "&#39;")}"`), `en alt ${id}`);
  }
  assert.match(nlHome, /<source type="image\/webp" srcset="\/static\/photos\/madrid-zonsondergang-lg\.webp"/);
  // Only the first hero background and the first two cards load eagerly.
  const eager = nlHome.match(/<img(?![^>]*loading="lazy")[^>]*src="\/static\/photos\/[^"]+"/g) ?? [];
  assert.equal(eager.length, 3, eager.join("\n"));
});

test("the hero carousel shows photos without links or buttons", () => {
  for (const lang of config.languages) {
    const home = read(lang, "home");
    const carousel = home.slice(home.indexOf("data-carousel"), home.indexOf("data-carousel-status"));
    assert.equal((carousel.match(/<figure class="carousel__card polaroid">/g) ?? []).length, config.slides.length, lang);
    assert.doesNotMatch(carousel, /<a |<button/, lang);
  }
});

test("the footer has no photo credits", () => {
  for (const lang of config.languages) for (const page of PAGES) {
    const html = read(lang, page);
    assert.doesNotMatch(html.slice(html.indexOf('<footer class="site-footer">')), /unsplash/i, `${lang}/${page}`);
  }
});

test("every photo is either an Unsplash photo with a photographer or records its source", () => {
  for (const p of photos) {
    if (p.unsplash) assert.ok(p.by && p.user, `${p.id}: Unsplash photo needs by and user`);
    else assert.ok(p.source && !p.user, `${p.id}: non-Unsplash photo needs a source and no Unsplash user`);
  }
});

test("cropRect keeps the aspect ratio, stays inside the image and follows the focus", () => {
  const r = cropRect(6000, 4000, 1920, 1080, [0.5, 0.5]);
  assert.deepEqual(r, { x: 0, y: 313, w: 6000, h: 3375 });
  const top = cropRect(6000, 4000, 1920, 1080, [0.5, 0]);
  assert.equal(top.y, 0);
  const right = cropRect(6000, 4000, 720, 900, [1, 0.5]);
  assert.equal(right.x + right.w, 6000);
  assert.equal(right.h, 4000);
});

test("sign-up: empty state without a URL, external link with one", () => {
  const ctx = { lang: "nl", locale: "nl-NL", t: createTranslator(loadDictionary("nl"), "nl"), page: "signup", config };
  const closed = String(SignupStatus(ctx, { url: null, opens: null, deadline: null }));
  assert.match(closed, /data-signup-state="closed"/);
  assert.match(closed, /class="tbd"/);
  assert.doesNotMatch(closed, /<a /);
  const open = String(SignupStatus(ctx, { url: "https://example.org/form", opens: "2026-12-01", deadline: "2027-01-15" }));
  assert.match(open, /href="https:\/\/example\.org\/form"/);
  assert.match(open, /15 januari 2027/);
  assert.match(open, /opent een externe website/);
  // The form and the dates are separate boxes: the button sits in the form box only.
  const [formBox, datesBox] = open.split('class="status-card signup-dates');
  assert.match(formBox, /Het aanmeldformulier[^]*href="https:\/\/example\.org\/form"/);
  assert.match(datesBox, /Belangrijke data[^]*15 januari 2027/);
  assert.doesNotMatch(datesBox, /<a /);
});

test("FAQ shows an empty state without questions", () => {
  const ctx = { lang: "en", locale: "en-GB", t: createTranslator(loadDictionary("en"), "en"), page: "faq", config };
  assert.match(String(FaqList(ctx, [])), /No questions here yet/);
});

test("sponsors: wall on both home pages, logo row in the footer of every page", () => {
  for (const lang of config.languages) {
    assert.match(read(lang, "home"), /id="sponsors"/);
    for (const page of PAGES) {
      const html = read(lang, page);
      const footer = html.slice(html.indexOf('<footer class="site-footer">'));
      for (const s of config.sponsors) {
        assert.ok(footer.includes(`src="/static/sponsors/${s.logo}"`), `${lang}/${page}: ${s.name} logo`);
        // The name lives in the logo; the alt text names the sponsor for screen readers.
        assert.ok(footer.includes(`alt="${createTranslator(loadDictionary(lang), lang)("sponsors.logo", { name: s.name })}"`), `${lang}/${page}: ${s.name} alt`);
      }
    }
  }
  for (const s of config.sponsors) assert.ok(existsSync(join(out, "static/sponsors", s.logo)), s.logo);
  assert.doesNotMatch(read("nl", "home"), /sponsor(-mini)?__name/);
});

test("sponsors: nothing is rendered without sponsors", async () => {
  const { SponsorWall, SponsorStrip } = await import("../src/components/sponsors.js");
  const ctx = { lang: "nl", locale: "nl-NL", t: createTranslator(loadDictionary("nl"), "nl"), page: "home", config: { ...config, sponsors: [] } };
  assert.equal(SponsorWall(ctx), "");
  assert.equal(SponsorStrip(ctx), "");
});

test("sponsors: iTrainee is in the middle", () => {
  assert.deepEqual(config.sponsors.map((s) => s.name), ["ChipSoft", "iTrainee", "Avisi"]);
});

test("timeline on home: all events in order, per language, with placeholders", () => {
  const nl = read("nl", "home");
  const en = read("en", "home");
  assert.match(nl, /id="timeline"/);
  const ids = [...nl.matchAll(/class="timeline__item[^"]*" data-date="([^"]+)"|class="timeline__item[^"]*">/g)].length;
  assert.equal(ids, config.timeline.length);
  assert.ok(nl.indexOf("Hypeborrel") < nl.indexOf("Vertrek naar Madrid"));
  assert.match(nl, /Lunchlezing <span class="timeline__host">van ChipSoft<\/span>/);
  assert.match(en, /Lunch lecture <span class="timeline__host">by ChipSoft<\/span>/);
  assert.match(nl, /25 februari 2027<span class="timeline__time">, 11:00–12:30/);
  assert.match(nl, /van iTrainee/);
  assert.match(nl, /17:15–19:30/);
  // Badges are only turned on in the browser.
  assert.doesNotMatch(nl, /timeline__badge--next"(?! hidden)/);
});

test("contact is in the main navigation on every page", () => {
  for (const lang of config.languages) for (const page of PAGES) {
    const html = read(lang, page);
    const nav = html.slice(html.indexOf('<nav class="site-nav"'), html.indexOf("</nav>"));
    assert.ok(nav.includes(`href="${pathFor(lang, "contact")}"`), `${lang}/${page}`);
  }
});

test("home: the boarding pass shows the price and what is and isn't included", () => {
  const nl = read("nl", "home");
  const en = read("en", "home");
  const pass = (html) => html.slice(html.indexOf('<article class="pass"'), html.indexOf("</article>", html.indexOf('<article class="pass"')));
  assert.ok(pass(nl).includes(formatMoney(config.costs.price, "nl-NL")));
  assert.ok(pass(en).includes(formatMoney(config.costs.price, "en-GB")));
  const nlDict = loadDictionary("nl");
  for (const item of config.costs.items.filter((i) => i.included !== null)) {
    assert.ok(pass(nl).includes(nlDict.costs.items[item.id]), item.id);
  }
  // The pass comes before the city cards, the timeline and the previous trips.
  assert.ok(nl.indexOf('class="pass"') < nl.indexOf('id="programme"'));
  assert.ok(nl.indexOf('id="programme"') < nl.indexOf('id="timeline"'));
  assert.ok(nl.indexOf('id="timeline"') < nl.indexOf('id="previous"'));
  // The FAQ comes last, after the previous trips.
  assert.ok(nl.indexOf('id="previous"') < nl.indexOf('id="faq"'));
});

test("programme: only planned items, under their city on home", () => {
  for (const lang of config.languages) {
    const dict = loadDictionary(lang);
    const home = read(lang, "home");
    for (const city of config.cities) {
      const start = home.indexOf(`<article class="city-card paper-card" id="${city.id}"`);
      assert.ok(start !== -1, `${lang}: ${city.id}`);
      const card = home.slice(start, home.indexOf("</article>", start));
      const items = config.programme.filter((p) => p.city === city.id);
      assert.equal((card.match(/class="day-row"/g) ?? []).length, items.length, `${lang}: ${city.id}`);
      for (const p of items) assert.ok(card.includes(dict.programme.items[p.item]), `${lang}: ${p.item}`);
    }
  }
  // Items follow the config order; the day trip has no date yet.
  const madrid = read("nl", "home").slice(read("nl", "home").indexOf('id="madrid"'));
  assert.match(madrid, /Vlucht Amsterdam – Madrid[^]*datum volgt<\/span><\/span>\s*<span class="day-row__what">Dagtrip vanuit Madrid/);
  // The visit in València comes before the flight home.
  const valencia = read("nl", "home").slice(read("nl", "home").indexOf('id="valencia"'));
  assert.ok(valencia.indexOf("Universiteits- en/of bedrijfsbezoek") < valencia.indexOf("Vlucht València – Amsterdam"));
  // Five days in Madrid, four in València: the train goes on 22 April.
  assert.equal(config.timeline.find((e) => e.id === "train").date, "2027-04-22");
});

test("previous trips: page per language with every album photo, cards on home, link in the footer", async () => {
  const { albums, photoSrc } = await import("../src/recap.js");
  assert.equal(pathFor("nl", "recap"), "/nl/voorgaande-jaren/");
  assert.equal(pathFor("en", "recap"), "/en/previous-trips/");
  for (const lang of config.languages) {
    const dict = loadDictionary(lang);
    const page = read(lang, "recap");
    for (const [trip, album] of Object.entries(albums)) {
      const section = page.slice(page.indexOf(`id="${trip}"`));
      for (const p of album.photos) {
        assert.ok(existsSync(join(out, photoSrc(trip, p).slice(1))), `${trip}: ${p.file}`);
        assert.ok(section.includes(`src="${photoSrc(trip, p)}"`), `${lang}: ${trip} ${p.id}`);
        assert.ok(section.includes(`alt="${dict.recap.trips[trip].photos[p.id].alt.replaceAll("'", "&#39;")}"`), `${lang}: alt ${trip} ${p.id}`);
        assert.ok(section.includes(`width="${p.width}" height="${p.height}"`), `${trip}: ${p.id} size`);
      }
    }
    // Home: a card for every previous trip, and a link to the page.
    const home = read(lang, "home");
    const previous = home.slice(home.indexOf('id="previous"'), home.indexOf("</section>", home.indexOf('id="previous"')));
    assert.equal((previous.match(/class="trip-card paper-card"/g) ?? []).length, config.pastTrips.length, lang);
    assert.ok(previous.includes(`href="${pathFor(lang, "recap")}"`));
    const footer = page.slice(page.indexOf('<footer class="site-footer">'));
    assert.ok(footer.includes(`href="${pathFor(lang, "recap")}"`));
  }
  assert.ok(existsSync(join(out, "static/recap/tokyo-2026-logo.png")));
});

test("previous trips: no dates, cards link to the album when there is one", async () => {
  const { albums } = await import("../src/recap.js");
  for (const lang of config.languages) {
    const page = read(lang, "recap");
    const grid = page.slice(page.indexOf('class="trip-grid"'), page.indexOf("</ul>", page.indexOf('class="trip-grid"')));
    assert.doesNotMatch(grid, /datum volgt|date to follow|20\d\d-\d\d-\d\d/, lang);
    for (const trip of config.pastTrips) {
      const href = `href="${pathFor(lang, "recap", trip.id)}"`;
      assert.equal(grid.includes(href), Boolean(albums[trip.id]), `${lang}: ${trip.id}`);
      if (albums[trip.id]) assert.match(page, new RegExp(`<section class="section[^>]*id="${trip.id}"`));
    }
  }
});

test("album photos have no captions", () => {
  for (const lang of config.languages) {
    const page = read(lang, "recap");
    for (const wall of page.split('class="gallery gallery--recap"').slice(1)) {
      assert.doesNotMatch(wall.slice(0, wall.indexOf("</ul>")), /figcaption/, lang);
    }
  }
});

test("recap ends with the next flight: Tokyo logo, route, 2027 emblem and a link to home", () => {
  for (const lang of config.languages) {
    const page = read(lang, "recap");
    const start = page.indexOf("data-next-trip");
    assert.ok(start > page.indexOf('class="gallery gallery--recap"'), lang);
    const block = page.slice(start, page.indexOf("</section>", start));
    assert.ok(block.includes('src="/static/recap/tokyo-2026-logo.png"'));
    assert.ok(block.includes('src="/static/brand/logo-emblem.png"'));
    assert.match(block, /class="next-trip__route" aria-hidden="true"/);
    assert.ok(block.includes(`href="${pathFor(lang, "home")}"`));
    assert.match(block, /<h2[^>]*id="next-trip-title"/);
    assert.match(block, /<a class="btn btn--gold"/);
  }
});

test("buttons follow the button system: ticket for sign-up, gold on the dark recap block", () => {
  const button = (html, scope) => {
    const at = html.indexOf(scope);
    const start = html.indexOf('<a class="btn', at);
    return html.slice(start, html.indexOf("</a>", start));
  };
  for (const lang of config.languages) {
    const home = read(lang, "home");
    const signupHref = `href="${pathFor(lang, "signup")}"`;
    // Hero: cream ticket on the dark photo; ticket stub on home: bordeaux ticket.
    const hero = button(home, 'class="hero__cta"');
    assert.match(hero, /class="btn btn--ticket btn--cream"/);
    assert.ok(hero.includes(signupHref));
    assert.match(hero, /class="btn__stub"><svg/);
    const pass = button(home, 'class="pass__stub"');
    assert.match(pass, /class="btn btn--ticket btn--wine"/);
    assert.ok(pass.includes(signupHref));
    // Recap: gold, plain text.
    const next = button(read(lang, "recap"), "data-next-trip");
    assert.match(next, /class="btn btn--gold"/);
    assert.doesNotMatch(next, /<svg/);
  }
  // Sign-up page: bordeaux ticket whose stub shows the external-link icon.
  const ctx = { lang: "nl", locale: "nl-NL", t: createTranslator(loadDictionary("nl"), "nl"), page: "signup", config };
  const open = String(SignupStatus(ctx, { url: "https://example.org/form", opens: null, deadline: null }));
  assert.match(open, /class="btn btn--ticket btn--wine"[^>]*rel="noopener"/);
  assert.match(open, /class="btn__stub"><svg[^]*?opent een externe website/);
});

test("FAQ on home: every question, the price from the config", () => {
  for (const lang of config.languages) {
    const home = read(lang, "home");
    const faq = home.slice(home.indexOf('id="faq"'), home.indexOf("</section>", home.indexOf('id="faq"')));
    assert.equal((faq.match(/class="faq__item"/g) ?? []).length, 6, lang);
    assert.ok(faq.includes(formatMoney(config.costs.price, config.locales[lang])), lang);
  }
});

test("previous trips: a card per trip, newest first, and the Tokyo, Istanbul and Hanoi stories with four facts each", () => {
  const years = config.pastTrips.map((t) => t.year);
  assert.deepEqual(years, [...years].sort((a, b) => b - a));
  for (const lang of config.languages) {
    const dict = loadDictionary(lang);
    const page = read(lang, "recap");
    assert.match(page, new RegExp(`<h1 class="recap-hero__title" id="page-title">${dict.recap.title}</h1>`), lang);
    const grid = page.slice(page.indexOf('class="trip-grid"'), page.indexOf("</ul>", page.indexOf('class="trip-grid"')));
    assert.equal((grid.match(/class="trip-card paper-card"/g) ?? []).length, config.pastTrips.length, lang);
    for (const trip of config.pastTrips) {
      assert.ok(grid.includes(dict.recap.trips[trip.id].city), `${lang}: ${trip.id}`);
      // Trips with an album link to it; the target exists on the page.
      if (trip.album) assert.ok(grid.includes(`href="#${trip.id}"`) && page.includes(`id="${trip.id}"`), `${lang}: ${trip.id} album`);
    }
    assert.ok(page.includes('class="recap-story__logo" src="/static/recap/tokyo-2026-logo.png"'), lang);
    for (const trip of ["tokyo", "istanbul", "hanoi"]) {
      const start = page.indexOf(`id="${trip}-title"`);
      const section = page.slice(start, page.indexOf("</section>", start));
      assert.equal((section.match(/class="recap-facts__item"/g) ?? []).length, 4, `${lang}: ${trip}`);
    }
    // Number of days per trip: the real number, no "not known yet".
    for (const [trip, n] of [["tokyo", "12"], ["istanbul", "11"], ["hanoi", "10"]]) {
      const section = page.slice(page.indexOf(`id="${trip}-title"`));
      const days = section.slice(section.indexOf("<dt>"), section.indexOf("</dd>") + "</dd>".length);
      assert.ok(days.includes(dict.recap.trips[trip].facts.days.label), `${lang}: ${trip}`);
      assert.match(days, new RegExp(`<dd>\\s*${n}\\s*</dd>`), `${lang}: ${trip}`);
    }
  }
});

test("sign-up page links to the Google Form in both languages", () => {
  assert.match(config.signup.url, /^https:\/\/(forms\.gle|docs\.google\.com\/forms)\//);
  for (const lang of config.languages) {
    const page = read(lang, "signup");
    assert.match(page, /data-signup-state="open"/, lang);
    assert.ok(page.includes(`href="${config.signup.url}"`), lang);
    assert.match(page, /Google Forms/, lang);
  }
});

test("contact: committee email and every member with their role, per language", () => {
  assert.ok(!config.committee.some((m) => m.name === "Julian Splinter"));
  // Charlotte is treasurer; the interim role is gone.
  assert.deepEqual(config.committee.find((m) => m.name === "Charlotte Bielschowsky")?.roles, ["treasurer"]);
  assert.ok(!config.committee.some((m) => m.roles.includes("treasurerInterim")));
  assert.equal(config.contact.email, "studytrip@stichtingsticky.nl");
  for (const lang of config.languages) {
    const dict = loadDictionary(lang);
    const page = read(lang, "contact");
    assert.ok(page.includes('href="mailto:studytrip@stichtingsticky.nl"'), lang);
    // There is no Instagram account, so no row (and no "not known yet") for it.
    assert.doesNotMatch(page, /instagram/i, lang);
    const crew = page.slice(page.indexOf('class="crew"'));
    assert.equal((crew.match(/class="crew__member/g) ?? []).length, config.committee.length);
    for (const m of config.committee) {
      assert.ok(crew.includes(m.name), `${lang}: ${m.name}`);
      for (const role of m.roles) assert.ok(crew.includes(dict.contact.roles[role]), `${lang}: ${role}`);
    }
  }
});

test("contact form: posts to Formspree, works without JS, labelled fields and a privacy note", () => {
  assert.equal(config.contact.formEndpoint, "https://formspree.io/f/xdegrraw");
  for (const lang of config.languages) {
    const dict = loadDictionary(lang);
    const page = read(lang, "contact");
    const form = page.slice(page.indexOf("<form"), page.indexOf("</form>"));
    assert.match(form, /action="https:\/\/formspree\.io\/f\/xdegrraw" method="POST"/);
    assert.match(form, /data-contact-form/);
    for (const [id, attrs] of [["contact-name", /autocomplete="name"/], ["contact-email", /type="email"[^>]*required|required[^>]*type="email"/], ["contact-message", /required/]]) {
      assert.ok(form.includes(`<label class="field__label" for="${id}"`), `${lang}: label ${id}`);
      const field = form.slice(form.indexOf(`id="${id}"`) - 200, form.indexOf(`id="${id}"`) + 300);
      assert.match(field, attrs, `${lang}: ${id}`);
    }
    // Spam trap: hidden from people and screen readers, not tabbable.
    assert.match(form, /name="_gotcha"[^>]*tabindex="-1"/);
    assert.match(form, /<button class="btn btn--paper" type="submit">/);
    assert.ok(page.includes(dict.contact.form.privacy.replaceAll("'", "&#39;")), `${lang}: privacy note`);
    assert.match(page, /role="status"[^>]*data-contact-status|data-contact-status[^>]*role="status"/);
  }
});
