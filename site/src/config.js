// Everything about the trip that isn't translated text. Use null for anything
// that isn't known yet: the site then shows a clearly marked placeholder.

export const config = {
  languages: ["nl", "en"],
  defaultLang: "nl",
  locales: { nl: "nl-NL", en: "en-GB" },

  trip: {
    start: "2027-04-17",
    end: "2027-04-26",
    // Countdown target, Europe/Amsterdam. 17 April 2027 is summer time (UTC+2).
    // Change the time here once the departure time is known.
    departure: "2027-04-17T00:00:00+02:00",
    route: { from: "AMS", to: "MAD" },
  },

  // Sign-up happens in an external form. While url is null the sign-up page
  // shows "not open yet" instead of a button.
  signup: { url: null, opens: null, deadline: null },

  // Amounts in euros (numbers), dates as YYYY-MM-DD.
  costs: {
    price: 649, // may still drop with extra sponsorship (costs.priceNote)
    deposit: null,
    paymentDeadline: null,
    // included: true / false / null (not confirmed yet; shown as a third list)
    items: [
      { id: "flights", included: true },
      { id: "train", included: true },
      { id: "accommodation", included: true },
      { id: "dayTrips", included: true },
      { id: "insurance", included: true },
      { id: "universityVisit", included: true },
      { id: "companyVisit", included: true },
      { id: "transport", included: false },
      { id: "meals", included: false },
    ],
  },

  // formEndpoint: Formspree form; messages arrive in the committee's mailbox.
  contact: { email: "studytrip@stichtingsticky.nl", formEndpoint: "https://formspree.io/f/xdegrraw" },

  // Study trip committee, shown on the contact page in this order. roles refer
  // to contact.roles.<role> in the translation files; someone can have several.
  committee: [
    { name: "Furkan Kaçmaz", roles: ["chairman"] },
    { name: "Bram de Haas", roles: ["acquisition"] },
    { name: "Jari van Polen", roles: ["partnerships"] },
    { name: "Leontina van Kampen", roles: ["accommodation"] },
    { name: "David Burg", roles: ["transport"] },
    { name: "Bodhi Ridderikhof", roles: ["culture"] },
    { name: "Robert Karzijn", roles: ["internalAffairs", "treasurerInterim"] },
  ],

  // Sponsors, shown below the hero on home and in the footer of every page.
  // logo: file in site/assets/sponsors/ (official logos from each sponsor's
  // own website), with its pixel size. tone "dark" puts the logo on a dark
  // tile, for negative (white) logos. url: null for no link.
  sponsors: [
    // iTrainee in the middle (requested by the committee).
    { name: "ChipSoft", logo: "chipsoft.svg", width: 260, height: 72, tone: "light", url: null },
    { name: "iTrainee", logo: "itrainee.webp", width: 414, height: 123, tone: "dark", url: null },
    { name: "Avisi", logo: "avisi.png", width: 1929, height: 501, tone: "light", url: null },
  ],

  // Days of the trip. `items` refer to programme.items.* in the translation files;
  // days without items show "programme to follow".
  days: [
    { date: "2027-04-17", city: "madrid", items: ["flightOut"] },
    { date: "2027-04-18", city: "madrid", items: [] },
    { date: "2027-04-19", city: "madrid", items: [] },
    { date: "2027-04-20", city: "madrid", items: [] },
    { date: "2027-04-21", city: "valencia", items: ["train"] },
    { date: "2027-04-22", city: "valencia", items: [] },
    { date: "2027-04-23", city: "valencia", items: [] },
    { date: "2027-04-24", city: "valencia", items: [] },
    { date: "2027-04-25", city: "valencia", items: [] },
    { date: "2027-04-26", city: "valencia", items: ["flightBack"] },
  ],

  // card: photo on the home city card; banner: wide photo on the programme page.
  cities: [
    { id: "madrid", from: "2027-04-17", to: "2027-04-21", card: "madrid-metropolis", banner: "madrid-granvia" },
    { id: "valencia", from: "2027-04-21", to: "2027-04-26", card: "valencia-opera", banner: "valencia-centrum" },
  ],

  // Carousel in the hero. Labels live in hero.slides.* per language; the photo
  // (src/photos.js) is used for the card and, large, as the hero background.
  slides: [
    { id: "madrid", photo: "madrid-zonsondergang", link: { page: "programme", hash: "madrid" } },
    { id: "valencia", photo: "valencia-ayuntamiento", link: { page: "programme", hash: "valencia" } },
    { id: "cac", photo: "valencia-zonsondergang", link: { page: "programme", hash: "valencia" } },
    { id: "cibeles", photo: "madrid-cibeles", link: { page: "programme", hash: "madrid" } },
    { id: "beach", photo: "valencia-malvarrosa", link: { page: "programme", hash: "valencia" } },
    { id: "retiro", photo: "madrid-retiro", link: { page: "programme", hash: "madrid" } },
    { id: "bernabeu", photo: "madrid-bernabeu", link: { page: "programme", hash: "madrid" } },
    { id: "paella", photo: "valencia-paella", link: { page: "programme", hash: "valencia" } },
    { id: "tapas", photo: "madrid-tapasbar", link: { page: "programme", hash: "madrid" } },
    { id: "mestalla", photo: "valencia-mestalla", link: { page: "programme", hash: "valencia" } },
  ],

  // Timeline on home. Texts live in timeline.events.<id> per language.
  // date: YYYY-MM-DD or null (shown as "date to follow"); company: lunch
  // lecture host, or null. Order doesn't matter: see src/lib/timeline.js.
  timeline: [
    { id: "hypeborrel", type: "borrel", date: "2026-12-03", time: "17:15–19:30" },
    { id: "deelnemersborrel1", type: "borrel", date: "2026-12-15", time: null },
    { id: "lunch1", type: "lunch", date: null, time: null, company: null },
    { id: "lunch2", type: "lunch", date: null, time: null, company: null },
    { id: "deelnemersborrel2", type: "borrel", date: "2027-03-10", time: null },
    { id: "departure", type: "trip", date: "2027-04-17", time: null },
    { id: "train", type: "trip", date: "2027-04-21", time: null },
    { id: "return", type: "trip", date: "2027-04-26", time: null },
  ],
};
