import { raw } from "../lib/html.js";

// Inline icons; they inherit currentColor and are hidden from screen readers.
const svg = (body, size = 20) =>
  raw(`<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`);

export const icons = {
  prev: () => svg('<path d="M15 6l-6 6 6 6"/>'),
  next: () => svg('<path d="M9 6l6 6-6 6"/>'),
  pause: () => svg('<path d="M9 6v12M15 6v12"/>'),
  play: () => svg('<path d="M8 5l11 7-11 7z"/>'),
  menu: () => svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: () => svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  external: () => svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', 16),
  // Plane taking off, for the stub of the sign-up (ticket) button.
  takeoff: () => svg('<path d="M2 16h20M6.5 16 4 9.5l2-.5 3 4 4.5-1.2L10 4l2.5-.6 6 7.5 3-.8a1.3 1.3 0 0 1 .7 2.5L6.5 16"/>', 22),
  plane: () => svg('<path d="M2 16l20-6-20-6 4 6-4 6zM6 10h8"/>', 18),
};
