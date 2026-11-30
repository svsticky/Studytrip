// Atmosphere photos (Unsplash License). Alt texts live in the translation
// files under photos.<id>. `focus` is the point (0–1 of width/height) that
// stays in view when scripts/process-photos.mjs crops to 16:9 (lg) and 4:5 (sm).

export const PHOTO_SIZES = {
  lg: { width: 1920, height: 1080 }, // headers and hero backgrounds
  sm: { width: 720, height: 900 }, // cards, carousel and gallery
};

export const photos = [
  { id: "madrid-avond", unsplash: "-ZpShwjvswk", city: "madrid", by: "Quique Olivar", user: "quique_olivar", focus: { lg: [0.5, 0.45], sm: [0.38, 0.5] } },
  { id: "madrid-skyline", unsplash: "6aZW985O8y8", city: "madrid", by: "Pietra Cruz", user: "bypietracruz", focus: { lg: [0.5, 0.3], sm: [0.5, 0.5] } },
  { id: "madrid-metropolis", unsplash: "VwDLq2v4Ba4", city: "madrid", by: "Igor Oliyarnik", user: "igorius", focus: { lg: [0.5, 0.33], sm: [0.5, 0.45] } },
  { id: "madrid-klokkentoren", unsplash: "lIyu0aLbMVI", city: "madrid", by: "Víctor Elvira Ávalos", user: "victor_011", focus: { lg: [0.5, 0.6], sm: [0.5, 0.5] } },
  { id: "madrid-straatje", unsplash: "zHx9sjHpAGw", city: "madrid", by: "Thomas Lefebvre", user: "magellol", focus: { lg: [0.5, 0.55], sm: [0.5, 0.55] } },
  { id: "madrid-plein", unsplash: "7RF6uOv_oo0", city: "madrid", by: "KreatePix - Yuni Martin", user: "yunistyle", focus: { lg: [0.5, 0.55], sm: [0.62, 0.5] } },
  { id: "valencia-opera", unsplash: "K59s88rLzzc", city: "valencia", by: "Ivan Henwood", user: "ivanhenwood12", focus: { lg: [0.5, 0.45], sm: [0.45, 0.5] } },
  { id: "valencia-palmen", unsplash: "H2EuNl5b5jc", city: "valencia", by: "Quique Olivar", user: "quique_olivar", focus: { lg: [0.5, 0.3], sm: [0.5, 0.5] } },
  { id: "valencia-strand", unsplash: "3Ufn5gW0siE", city: "valencia", by: "travelnow.or.crylater", user: "travelnow_or_crylater", focus: { lg: [0.5, 0.62], sm: [0.5, 0.6] } },
  { id: "valencia-tegels", unsplash: "l3Zo3-gj5cc", city: "valencia", by: "Marijn van der Marel", user: "marijnvdmarel", focus: { lg: [0.5, 0.5], sm: [0.5, 0.5] } },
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
