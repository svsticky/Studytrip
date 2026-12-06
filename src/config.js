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

  // Sign-up happens in a Google Form. While url is null the sign-up page
  // shows "not open yet" instead of a button. placeholder: true means url is
  // not the real form yet; the build warns until it is replaced.
  // opensTime / deadlineTime: "HH:MM" shown after the date, or null.
  signup: { url: "https://docs.google.com/forms/d/e/1FAIpQLScCf8UZb2bOUNQxlPT34FccCfkujtVTX8h3chTVZWAq96CQCA/viewform", placeholder: true, opens: "2026-12-03", opensTime: "20:00", deadline: "2026-12-16", deadlineTime: "12:00" },

  // Shown on the boarding pass on home. Amounts in euros (numbers).
  costs: {
    price: 649, // may still drop with extra sponsorship (ticket.priceNote)
    // included: true / false, or null while not confirmed (then left off the pass)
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
    { name: "Charlotte Bielschowsky", roles: ["treasurer"] },
    { name: "Bram de Haas", roles: ["acquisition"] },
    { name: "Jari van Polen", roles: ["partnerships"] },
    { name: "Leontina van Kampen", roles: ["accommodation"] },
    { name: "David Burg", roles: ["transport"] },
    { name: "Bodhi Ridderikhof", roles: ["culture"] },
    { name: "Robert Karzijn", roles: ["internalAffairs"] },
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

  // Programme: only what is planned, shown under its city on home in the
  // order below. item refers to programme.items.<item> in the translation
  // files; date: YYYY-MM-DD or null ("date to follow").
  programme: [
    { city: "madrid", item: "flightOut", date: "2027-04-17" },
    { city: "madrid", item: "dayTrip", date: null },
    { city: "madrid", item: "visit", date: null },
    { city: "madrid", item: "trainOut", date: "2027-04-22" },
    { city: "valencia", item: "trainIn", date: "2027-04-22" },
    { city: "valencia", item: "visit", date: null },
    { city: "valencia", item: "flightBack", date: "2027-04-26" },
  ],

  // card: photo on the city card in the programme section on home.
  cities: [
    { id: "madrid", from: "2027-04-17", to: "2027-04-22", card: "madrid-plazamayor" },
    { id: "valencia", from: "2027-04-22", to: "2027-04-26", card: "valencia-palau" },
  ],

  // Carousel in the hero. Labels live in hero.slides.* per language; the photo
  // (src/photos.js) is used for the card and, large, as the hero background.
  slides: [
    { id: "madrid", photo: "madrid-zonsondergang" },
    { id: "valencia", photo: "valencia-ayuntamiento" },
    { id: "cac", photo: "valencia-zonsondergang" },
    { id: "cibeles", photo: "madrid-cibeles" },
    { id: "beach", photo: "valencia-malvarrosa" },
    { id: "retiro", photo: "madrid-retiro" },
  ],

  // Previous study trips, newest first: on home and on the previous trips
  // page. City and country live in recap.trips.<id> per language. A trip with
  // an album in src/recap.js gets a photo section and a link to it; photo is
  // the album photo on its card (null: the airport code is shown instead).
  pastTrips: [
    { id: "tokyo", year: 2026, code: "TYO", photo: "group" },
    { id: "istanbul", year: 2025, code: "IST", photo: "insiderGroup" },
    { id: "hanoi", year: 2024, code: "HAN", photo: "streetFoodSelfie" },
  ],

  // Slides of the hype drinks (section on home). driveId: the id in the public
  // Google Drive link; cover: image in public/img/. null hides the section.
  presentation: { driveId: "1QDbhK3hIH5d3G3vwitajBTy7yXnn9M4Z", cover: "presentation-cover.webp" },

  // Timeline on home. Texts live in timeline.events.<id> per language.
  // date: YYYY-MM-DD or null (shown as "date to follow"); company: lunch
  // lecture host, or null; before: for an undated event, the id of the event
  // it comes just before. Order doesn't matter: see src/lib/timeline.js.
  timeline: [
    { id: "hypeborrel", type: "borrel", date: "2026-12-03", time: "17:15–19:30" },
    { id: "inschrijfdeadline", type: "deadline", date: "2026-12-16", time: "12:00" },
    { id: "tekendeadline", type: "deadline", date: "2026-12-18", time: null },
    { id: "deelnemersborrel1", type: "borrel", date: "2027-01-05", time: null },
    { id: "lunch1", type: "lunch", date: "2027-02-25", time: "11:00–12:30", company: "ChipSoft" },
    { id: "lunch2", type: "lunch", date: null, time: null, company: "iTrainee", before: "deelnemersborrel2" },
    { id: "deelnemersborrel2", type: "borrel", date: "2027-03-10", time: null },
    { id: "departure", type: "trip", date: "2027-04-17", time: null },
    { id: "train", type: "trip", date: "2027-04-22", time: null },
    { id: "return", type: "trip", date: "2027-04-26", time: null },
  ],
};
