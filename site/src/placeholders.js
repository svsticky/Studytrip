import { tokens } from "./tokens.js";
import { escapeHtml } from "./lib/html.js";

// Placeholder "photos" in house colours, clearly labelled, until real photos are in.
// Each slide gets its own composition so the carousel and hero visibly change.
const SCENES = {
  madrid: { bg: ["maroon", "maroon-deep"], shape: "arches" },
  valencia: { bg: ["maroon-soft", "maroon"], shape: "sun" },
  cac: { bg: ["maroon-deep", "maroon-soft"], shape: "ribs" },
  retiro: { bg: ["maroon", "flap-bg"], shape: "trees" },
  fallas: { bg: ["maroon-soft", "maroon-deep"], shape: "sparks" },
  beach: { bg: ["maroon", "maroon-soft"], shape: "waves" },
};

const c = (name) => tokens[name];

function shape(kind, w, h) {
  const g = c("gold");
  const line = c("line");
  switch (kind) {
    case "arches":
      return [0, 1, 2, 3].map((i) => `<path d="M${w * (0.1 + i * 0.22)} ${h} v-${h * 0.3} a${w * 0.09} ${w * 0.09} 0 0 1 ${w * 0.18} 0 v${h * 0.3}" fill="none" stroke="${line}" stroke-opacity=".35" stroke-width="${w * 0.012}"/>`).join("");
    case "sun":
      return `<circle cx="${w * 0.7}" cy="${h * 0.32}" r="${w * 0.16}" fill="${g}" fill-opacity=".55"/><rect y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="${c("maroon-deep")}" fill-opacity=".45"/>`;
    case "ribs":
      return Array.from({ length: 9 }, (_, i) => `<path d="M${w * (0.05 + i * 0.11)} ${h} Q ${w * 0.5} ${h * 0.25} ${w * (0.95 - i * 0.02)} ${h * 0.2}" fill="none" stroke="${line}" stroke-opacity=".3" stroke-width="${w * 0.006}"/>`).join("");
    case "trees":
      return Array.from({ length: 6 }, (_, i) => `<circle cx="${w * (0.08 + i * 0.17)}" cy="${h * (0.68 + (i % 2) * 0.06)}" r="${w * 0.11}" fill="${g}" fill-opacity="${0.18 + (i % 3) * 0.08}"/>`).join("");
    case "sparks":
      return Array.from({ length: 14 }, (_, i) => `<circle cx="${w * ((i * 37) % 100) / 100}" cy="${h * (0.12 + ((i * 23) % 60) / 100)}" r="${w * (0.01 + (i % 4) * 0.008)}" fill="${g}" fill-opacity=".7"/>`).join("");
    case "waves":
      return [0, 1, 2].map((i) => `<path d="M0 ${h * (0.6 + i * 0.12)} q ${w * 0.125} -${h * 0.05} ${w * 0.25} 0 t ${w * 0.25} 0 t ${w * 0.25} 0 t ${w * 0.25} 0 V${h} H0z" fill="${c("cream")}" fill-opacity="${0.1 + i * 0.06}"/>`).join("");
    default:
      throw new Error(`Unknown placeholder shape "${kind}"`);
  }
}

// kind: "card" (portrait, big label) or "hero" (landscape, small corner label).
export function placeholderSvg(id, label, kind) {
  const scene = SCENES[id];
  if (!scene) throw new Error(`No placeholder scene for slide "${id}"`);
  const [w, h] = kind === "card" ? [576, 712] : [1600, 900];
  const text = escapeHtml(label);
  const caption =
    kind === "card"
      ? `<text x="${w / 2}" y="${h * 0.44}" text-anchor="middle" font-family="Georgia, serif" font-size="${text.length > 18 ? 34 : 52}" fill="${c("cream")}">${text}</text>
         <text x="${w / 2}" y="${h * 0.44 + 46}" text-anchor="middle" font-family="monospace" font-size="20" letter-spacing="4" fill="${c("gold")}">PLACEHOLDER</text>`
      : `<text x="${w - 40}" y="${h - 36}" text-anchor="end" font-family="monospace" font-size="22" letter-spacing="3" fill="${c("cream")}" fill-opacity=".8">PLACEHOLDER · ${text.toUpperCase()}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c(scene.bg[0])}"/><stop offset="1" stop-color="${c(scene.bg[1])}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  ${shape(scene.shape, w, h)}
  ${caption}
</svg>
`;
}
