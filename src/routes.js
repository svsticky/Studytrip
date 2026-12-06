// URL per page and language. Switching language keeps you on the same page.
// Programme, timeline and FAQ are sections on home; the nav links to them with
// a hash (see components/header.js). "recap" is the previous trips page.

export const PAGES = ["home", "signup", "contact", "recap"];

export const SLUGS = {
  nl: { home: "", signup: "aanmelden", contact: "contact", recap: "voorgaande-jaren" },
  en: { home: "", signup: "sign-up", contact: "contact", recap: "previous-trips" },
};

// Slides of the hype drinks.
PAGES.push("presentation");
SLUGS.nl.presentation = "presentatie";
SLUGS.en.presentation = "presentation";

export function pathFor(lang, page, hash) {
  const slug = SLUGS[lang]?.[page];
  if (slug === undefined) throw new Error(`No route for page "${page}" in "${lang}"`);
  return `/${lang}/${slug ? `${slug}/` : ""}${hash ? `#${hash}` : ""}`;
}

// File in dist/ for a page, e.g. nl/aanmelden/index.html.
export function fileFor(lang, page) {
  return `${pathFor(lang, page).slice(1)}index.html`;
}
