// URL per page and language. Switching language keeps you on the same page.

export const PAGES = ["home", "programme", "costs", "signup", "faq", "contact", "recap"];

export const SLUGS = {
  nl: { home: "", programme: "programma", costs: "kosten", signup: "aanmelden", faq: "faq", contact: "contact", recap: "terugblik" },
  en: { home: "", programme: "programme", costs: "costs", signup: "sign-up", faq: "faq", contact: "contact", recap: "recap" },
};

export function pathFor(lang, page, hash) {
  const slug = SLUGS[lang]?.[page];
  if (slug === undefined) throw new Error(`No route for page "${page}" in "${lang}"`);
  return `/${lang}/${slug ? `${slug}/` : ""}${hash ? `#${hash}` : ""}`;
}

// File in dist/ for a page, e.g. nl/kosten/index.html.
export function fileFor(lang, page) {
  return `${pathFor(lang, page).slice(1)}index.html`;
}
