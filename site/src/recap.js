// Photos of the 2026 trip to Tokyo, from the current site (../assets/recap/
// and ../assets/uTokyo.jpg). The build copies them to /static/recap/.
// Alt texts and captions live in the translation files under recap.photos.<id>.
// width/height are the file's pixel size, so the browser reserves the space.

export const RECAP_SOURCE = "../assets";

export const recapPhotos = [
  { id: "group", file: "group-photo.jpg", width: 1024, height: 768 },
  { id: "tower", file: "tokyo-tower.jpg", width: 768, height: 1024 },
  { id: "sushi", file: "sushi.jpg", width: 1024, height: 768 },
  { id: "asakusa", file: "asakusa.jpg", width: 768, height: 1024 },
  { id: "neon", file: "neon.jpg", width: 1086, height: 724 },
  { id: "utokyo", file: "uTokyo.jpg", source: "uTokyo.jpg", width: 1000, height: 750 },
  { id: "sake", file: "sake-barrels.jpg", width: 1024, height: 768 },
  { id: "crossing", file: "crossing.jpg", width: 360, height: 540 },
  { id: "nightOut", file: "night-out.jpg", width: 1024, height: 768 },
  { id: "pagoda", file: "pagoda.jpg", width: 768, height: 1024 },
  { id: "disneyGroup", file: "disneysea-group.jpg", width: 1024, height: 768 },
  { id: "alley", file: "alley.jpg", width: 360, height: 480 },
  { id: "torii", file: "torii-selfie.jpg", width: 480, height: 360 },
  { id: "sunset", file: "sunset-street.jpg", width: 768, height: 1024 },
  { id: "disney", file: "disneysea.jpg", width: 768, height: 1024 },
  { id: "park", file: "park.jpg", width: 768, height: 1024 },
  { id: "street", file: "street.jpg", width: 768, height: 1024 },
];

// Path of the original, relative to RECAP_SOURCE.
export const recapSource = (p) => p.source ?? `recap/${p.file}`;

// Photos on the home page teaser, per column. Each column has one 4:3 and one
// 3:4 photo, so all three columns end up exactly the same height.
export const RECAP_TEASER = [
  ["group", "tower"],
  ["asakusa", "sushi"],
  ["nightOut", "pagoda"],
];

export const recapPhoto = (id) => {
  const found = recapPhotos.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown recap photo "${id}"`);
  return found;
};
