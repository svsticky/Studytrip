// Photo albums of previous study trips, per trip id (see pastTrips in
// src/config.js). The build copies each photo to /static/<dir>/<file>.
// Alt texts live in the translation files under recap.trips.<trip>.photos.<id>.
// width/height are the file's pixel size, so the browser reserves the space.

export const albums = {
  // Tokyo 2026: from the current site (../assets/recap/ and ../assets/uTokyo.jpg).
  tokyo: {
    from: "../assets",
    dir: "recap",
    photos: [
      { id: "group", file: "group-photo.jpg", source: "recap/group-photo.jpg", width: 1024, height: 768 },
      { id: "tower", file: "tokyo-tower.jpg", source: "recap/tokyo-tower.jpg", width: 768, height: 1024 },
      { id: "sushi", file: "sushi.jpg", source: "recap/sushi.jpg", width: 1024, height: 768 },
      { id: "asakusa", file: "asakusa.jpg", source: "recap/asakusa.jpg", width: 768, height: 1024 },
      { id: "neon", file: "neon.jpg", source: "recap/neon.jpg", width: 1086, height: 724 },
      { id: "utokyo", file: "uTokyo.jpg", source: "uTokyo.jpg", width: 1000, height: 750 },
      { id: "sake", file: "sake-barrels.jpg", source: "recap/sake-barrels.jpg", width: 1024, height: 768 },
      { id: "crossing", file: "crossing.jpg", source: "recap/crossing.jpg", width: 360, height: 540 },
      { id: "nightOut", file: "night-out.jpg", source: "recap/night-out.jpg", width: 1024, height: 768 },
      { id: "pagoda", file: "pagoda.jpg", source: "recap/pagoda.jpg", width: 768, height: 1024 },
      { id: "disneyGroup", file: "disneysea-group.jpg", source: "recap/disneysea-group.jpg", width: 1024, height: 768 },
      { id: "alley", file: "alley.jpg", source: "recap/alley.jpg", width: 360, height: 480 },
      { id: "torii", file: "torii-selfie.jpg", source: "recap/torii-selfie.jpg", width: 480, height: 360 },
      { id: "sunset", file: "sunset-street.jpg", source: "recap/sunset-street.jpg", width: 768, height: 1024 },
      { id: "disney", file: "disneysea.jpg", source: "recap/disneysea.jpg", width: 768, height: 1024 },
      { id: "park", file: "park.jpg", source: "recap/park.jpg", width: 768, height: 1024 },
      { id: "street", file: "street.jpg", source: "recap/street.jpg", width: 768, height: 1024 },
    ],
  },
  // Hanoi 2024: a selection from the trip's shared Google Photos album,
  // resized to 1024 px and without metadata, in site/assets/past/hanoi/.
  hanoi: {
    from: "assets/past/hanoi",
    dir: "past/hanoi",
    photos: [
      { id: "trainStreetLanterns", file: "train-street-lanterns.jpg", width: 1024, height: 768 },
      { id: "trainPassing", file: "train-passing.jpg", width: 768, height: 1024 },
      { id: "lakeNight", file: "lake-night.jpg", width: 1024, height: 768 },
      { id: "lanternRestaurant", file: "lantern-restaurant.jpg", width: 1024, height: 771 },
      { id: "dinnerTable", file: "dinner-table.jpg", width: 768, height: 1024 },
      { id: "groupTour", file: "group-tour.jpg", width: 1024, height: 768 },
      { id: "hucBridge", file: "huc-bridge.jpg", width: 1024, height: 768 },
      { id: "cathedral", file: "cathedral.jpg", width: 768, height: 1024 },
      { id: "trainStreetDay", file: "train-street-day.jpg", width: 768, height: 1024 },
      { id: "templeOfLiterature", file: "temple-of-literature.jpg", width: 1024, height: 768 },
      { id: "templeAltar", file: "temple-altar.jpg", width: 1024, height: 768 },
      { id: "banhMi", file: "banh-mi.jpg", width: 1024, height: 768 },
      { id: "streetFoodSelfie", file: "street-food-selfie.jpg", width: 1024, height: 769 },
      { id: "tranQuocLake", file: "tran-quoc-lake.jpg", width: 1024, height: 768 },
      { id: "onePillarPagoda", file: "one-pillar-pagoda.jpg", width: 768, height: 1024 },
      { id: "tranQuocPagoda", file: "tran-quoc-pagoda.jpg", width: 768, height: 1024 },
    ],
  },
};

// Path of the original, relative to the album's `from` folder.
export const photoSource = (p) => p.source ?? p.file;

// URL of a photo on the site.
export const photoSrc = (trip, p) => `/static/${albums[trip].dir}/${p.file}`;

export function albumPhoto(trip, id) {
  const found = albums[trip]?.photos.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown photo "${id}" in album "${trip}"`);
  return found;
}
