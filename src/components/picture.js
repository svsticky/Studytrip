import { html, attrs } from "../lib/html.js";
import { photo, photoPath, PHOTO_SIZES } from "../photos.js";

// Responsive photo: WebP with a JPG fallback, alt text from photos.<id>.alt.
// size: "lg" (16:9, headers) or "sm" (4:5, cards). Lazy unless eager is set.
export function Picture(ctx, id, size, { className = "", eager = false, decorative = false, pictureAttrs = {} } = {}) {
  photo(id); // throws on an unknown id
  const { width, height } = PHOTO_SIZES[size];
  return html`<picture ${attrs({ class: className || null, ...pictureAttrs })}><source type="image/webp" srcset="${photoPath(id, size, "webp")}" /><img ${attrs({
    src: photoPath(id, size, "jpg"),
    alt: decorative ? "" : ctx.t(`photos.${id}.alt`),
    width,
    height,
    loading: eager ? null : "lazy",
    fetchpriority: eager ? "high" : null,
    decoding: "async",
  })} /></picture>`;
}
