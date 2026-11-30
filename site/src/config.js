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
    price: null,
    deposit: null,
    paymentDeadline: null,
    // included: true / false / null (not confirmed yet)
    items: [
      { id: "flights", included: null },
      { id: "train", included: null },
      { id: "accommodation", included: null },
      { id: "visits", included: null },
      { id: "dayTrips", included: null },
      { id: "transport", included: null },
      { id: "meals", included: null },
      { id: "insurance", included: null },
    ],
  },

  contact: { email: null, instagram: null },

  // Sponsors, shown below the hero on home and in the footer of every page.
  // logo: file in site/assets/sponsors/ (official logos from each sponsor's
  // own website), with its pixel size. tone "dark" puts the logo on a dark
  // tile, for negative (white) logos. url: null for no link.
  sponsors: [
    { name: "ChipSoft", logo: "chipsoft.svg", width: 260, height: 72, tone: "light", url: null },
    { name: "Avisi", logo: "avisi.png", width: 1929, height: 501, tone: "light", url: null },
    { name: "iTrainee", logo: "itrainee.webp", width: 414, height: 123, tone: "dark", url: null },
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

  cities: [
    { id: "madrid", from: "2027-04-17", to: "2027-04-21" },
    { id: "valencia", from: "2027-04-21", to: "2027-04-26" },
  ],

  // Carousel in the hero. Labels and alt texts live in hero.slides.* per language.
  slides: [
    { id: "madrid", link: { page: "programme", hash: "madrid" } },
    { id: "valencia", link: { page: "programme", hash: "valencia" } },
    { id: "cac", link: { page: "programme", hash: "valencia" } },
    { id: "retiro", link: { page: "programme", hash: "madrid" } },
    { id: "fallas", link: { page: "programme", hash: "valencia" } },
    { id: "beach", link: { page: "programme", hash: "valencia" } },
  ],

  keyDates: [
    { id: "signupOpens", date: null },
    { id: "signupDeadline", date: null },
    { id: "departure", date: "2027-04-17" },
    { id: "return", date: "2027-04-26" },
  ],
};
