// Atmosphere photos. Most are Unsplash License (unsplash id + photographer,
// credited in the footer). Photos without `unsplash` were supplied by the
// committee; `source` records where each came from (no licence checked).
// Alt texts live in the translation files under photos.<id>. `focus` is the point (0–1 of width/height) that
// stays in view when scripts/process-photos.mjs crops to 16:9 (lg) and 4:5 (sm).

export const PHOTO_SIZES = {
  lg: { width: 1920, height: 1080 }, // headers and hero backgrounds
  sm: { width: 720, height: 900 }, // cards, carousel and gallery
};

// Listed in the order of the programme page gallery: mixed on purpose.
export const photos = [
  { id: "valencia-zonsondergang", unsplash: "o9pBPw_AmY4", city: "valencia", by: "Sergei Gussev", user: "sergei_gussev", focus: { lg: [0.5, 0.55], sm: [0.55, 0.55] } },
  { id: "madrid-bernabeu", unsplash: "qCrKTET_09o", city: "madrid", by: "Vienna Reyes", user: "viennachanges", focus: { lg: [0.5, 0.5], sm: [0.5, 0.5] } },
  { id: "valencia-palmen", unsplash: "H2EuNl5b5jc", city: "valencia", by: "Quique Olivar", user: "quique_olivar", focus: { lg: [0.5, 0.3], sm: [0.5, 0.5] } },
  { id: "madrid-uitgaan", unsplash: "swnQTaOz0-o", city: "madrid", by: "Ani Augustine", user: "stinoco", focus: { lg: [0.5, 0.45], sm: [0.5, 0.5] } },
  { id: "valencia-paella", unsplash: "pgMKhgvf1O4", city: "valencia", by: "Sandra Wei", user: "17_wei", focus: { lg: [0.5, 0.5], sm: [0.45, 0.5] } },
  { id: "madrid-cibeles", unsplash: "SPTSWaDGDuU", city: "madrid", by: "Jimmy Hu", user: "woomantsing", focus: { lg: [0.5, 0.42], sm: [0.5, 0.5] } },
  { id: "valencia-strand", unsplash: "3Ufn5gW0siE", city: "valencia", by: "travelnow.or.crylater", user: "travelnow_or_crylater", focus: { lg: [0.5, 0.62], sm: [0.5, 0.6] } },
  { id: "madrid-straatje", unsplash: "zHx9sjHpAGw", city: "madrid", by: "Thomas Lefebvre", user: "magellol", focus: { lg: [0.5, 0.55], sm: [0.5, 0.55] } },
  { id: "valencia-palau", unsplash: "jKywkUgB4X4", city: "valencia", by: "Diego Olguin", user: "dieshock", focus: { lg: [0.5, 0.35], sm: [0.5, 0.42] } },
  { id: "madrid-plazamayor", unsplash: "vP8GtqpgjjU", city: "madrid", by: "Matt Dany", user: "mattdany", focus: { lg: [0.5, 0.4], sm: [0.5, 0.45] } },
  { id: "valencia-neon", unsplash: "5SCU2J5Noe0", city: "valencia", by: "Claudio Schwarz", user: "purzlbaum", focus: { lg: [0.5, 0.45], sm: [0.48, 0.45] } },
  { id: "madrid-granvia", unsplash: "WBGjg0DsO_g", city: "madrid", by: "Florian Wehde", user: "florianwehde", focus: { lg: [0.5, 0.55], sm: [0.33, 0.55] } },
  { id: "valencia-mestalla", unsplash: "uSepTc0kFDE", city: "valencia", by: "Guzmán Barquín", user: "guzmanbarquin", focus: { lg: [0.5, 0.5], sm: [0.62, 0.5] } },
  { id: "madrid-tapasbar", unsplash: "-V-ENAd192g", city: "madrid", by: "Maria Voss", user: "themariavoss", focus: { lg: [0.5, 0.5], sm: [0.42, 0.5] } },
  { id: "valencia-umbracle", city: "valencia", source: "https://hotspotvalencia.nl/wp-content/uploads/2025/01/IMG_6214-2.jpg", focus: { lg: [0.5, 0.4], sm: [0.5, 0.5] } },
  { id: "madrid-club", city: "madrid", source: "https://nightlifemadrid.com/wp-content/uploads/2020/05/Clubs-Madrid-Fucking-Monday.jpg", focus: { lg: [0.5, 0.5], sm: [0.5, 0.5] } },
  { id: "valencia-opera", unsplash: "K59s88rLzzc", city: "valencia", by: "Ivan Henwood", user: "ivanhenwood12", focus: { lg: [0.5, 0.45], sm: [0.45, 0.5] } },
  { id: "madrid-retiro", unsplash: "0G0k4DxGbI4", city: "madrid", by: "Martti Salmi", user: "marttisalmi", focus: { lg: [0.5, 0.55], sm: [0.51, 0.5] } },
  { id: "valencia-dj", unsplash: "7oKNq4D7fhs", city: "valencia", by: "Ivan Henwood", user: "ivanhenwood12", focus: { lg: [0.5, 0.5], sm: [0.33, 0.5] } },
  { id: "valencia-marina", city: "valencia", source: "Google Images thumbnail (encrypted-tbn0.gstatic.com), original unknown", focus: { lg: [0.5, 0.4], sm: [0.5, 0.5] } },
  { id: "madrid-avond", unsplash: "-ZpShwjvswk", city: "madrid", by: "Quique Olivar", user: "quique_olivar", focus: { lg: [0.5, 0.45], sm: [0.38, 0.5] } },
  { id: "valencia-tegels", unsplash: "l3Zo3-gj5cc", city: "valencia", by: "Marijn van der Marel", user: "marijnvdmarel", focus: { lg: [0.5, 0.5], sm: [0.5, 0.5] } },
  { id: "madrid-klokkentoren", unsplash: "lIyu0aLbMVI", city: "madrid", by: "Víctor Elvira Ávalos", user: "victor_011", focus: { lg: [0.5, 0.6], sm: [0.5, 0.5] } },
  { id: "valencia-malvarrosa", unsplash: "b1g0qdw_Eek", city: "valencia", by: "Lynn Van den Broeck", user: "lynnvdbr", focus: { lg: [0.5, 0.6], sm: [0.5, 0.5] } },
  { id: "madrid-metropolis", unsplash: "VwDLq2v4Ba4", city: "madrid", by: "Igor Oliyarnik", user: "igorius", focus: { lg: [0.5, 0.33], sm: [0.5, 0.45] } },
  { id: "valencia-ayuntamiento", unsplash: "eZ-94TCTJx8", city: "valencia", by: "elisa facciolo", user: "faccioloelisa", focus: { lg: [0.5, 0.45], sm: [0.55, 0.45] } },
  { id: "madrid-zonsondergang", unsplash: "g6ODyQLriDw", city: "madrid", by: "Alex Azabache", user: "alexazabache", focus: { lg: [0.5, 0.45], sm: [0.45, 0.6] } },
  { id: "valencia-centrum", unsplash: "J9FTErE57S0", city: "valencia", by: "Northleg Official", user: "northleg_official", focus: { lg: [0.5, 0.5], sm: [0.47, 0.5] } },
  { id: "madrid-skyline", unsplash: "6aZW985O8y8", city: "madrid", by: "Pietra Cruz", user: "bypietracruz", focus: { lg: [0.5, 0.3], sm: [0.5, 0.5] } },
  { id: "madrid-plein", unsplash: "7RF6uOv_oo0", city: "madrid", by: "KreatePix - Yuni Martin", user: "yunistyle", focus: { lg: [0.5, 0.55], sm: [0.62, 0.5] } },
];

export const photo = (id) => {
  const found = photos.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown photo "${id}"`);
  return found;
};

export const photoPath = (id, size, ext) => `/static/photos/${id}-${size}.${ext}`;

// Crop rectangle with the target aspect ratio, as large as possible, centred
// on the focus point and kept inside the image. Pure, so it can be tested.
export function cropRect(srcW, srcH, targetW, targetH, [fx, fy]) {
  const scale = Math.min(srcW / targetW, srcH / targetH);
  const w = Math.round(targetW * scale);
  const h = Math.round(targetH * scale);
  const clamp = (v, max) => Math.min(Math.max(v, 0), max);
  const x = clamp(Math.round(fx * srcW - w / 2), srcW - w);
  const y = clamp(Math.round(fy * srcH - h / 2), srcH - h);
  return { x, y, w, h };
}
