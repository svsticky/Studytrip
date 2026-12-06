// Study Trip 2027: interactions. Texts come from #site-data (translation files).
import { remaining, digits, changedPositions, spokenDuration, UNITS } from "./countdown.js";
import { timelineState, todayIn } from "./timeline.js";
import { readFormspreeResponse } from "./contact-form.js";
import { isSnowSeason } from "./snow.js";
import { SECRET, advance } from "./easter-egg.js";

const data = JSON.parse(document.getElementById("site-data").textContent);
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const reducedMotion = () => motionQuery.matches;

initMenu();
initLanguageMemory();
document.querySelectorAll("[data-countdown]").forEach(initCountdown);
document.querySelectorAll("[data-carousel]").forEach(initCarousel);
document.querySelectorAll("[data-timeline]").forEach(initTimeline);
document.querySelectorAll("[data-presentation]").forEach(initPresentation);
document.querySelectorAll("[data-next-trip]").forEach(initNextTrip);
document.querySelectorAll("[data-contact-form]").forEach(initContactForm);
initSnow();
initEasterEgg();

/* ---------- Snow ---------- */

// Snow falls over every page from 24 December to 2 January (Amsterdam time).
// ?sneeuw in the URL shows it on any other day, to check how it looks.
// Purely decorative: no snow for people who asked for reduced motion, and the
// canvas never catches clicks or reaches screen readers.
function initSnow() {
  const forced = new URLSearchParams(location.search).has("sneeuw");
  if (!forced && !isSnowSeason(todayIn("Europe/Amsterdam"))) return;

  const canvas = document.createElement("canvas");
  canvas.className = "snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const g = canvas.getContext("2d");
  let flakes = [];
  let frame = null;

  const flake = (y) => ({
    x: Math.random() * innerWidth,
    y,
    r: 1 + Math.random() * 2.5,
    speed: 0.4 + Math.random() * 1.1,
    drift: Math.random() * Math.PI * 2,
  });

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    // About one flake per 9000 px², at most 160, so phones stay smooth.
    const count = Math.min(160, Math.round((innerWidth * innerHeight) / 9000));
    flakes = Array.from({ length: count }, () => flake(Math.random() * innerHeight));
  }

  function draw() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    g.fillStyle = "rgba(255, 255, 255, 0.85)";
    // A faint maroon edge keeps the flakes visible on the cream sections too.
    g.strokeStyle = "rgba(42, 11, 16, 0.3)";
    g.lineWidth = 0.75;
    for (const f of flakes) {
      f.y += f.speed;
      f.drift += 0.01;
      f.x += Math.sin(f.drift) * 0.4;
      if (f.y > innerHeight + 5) Object.assign(f, flake(-5));
      g.beginPath();
      g.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    frame = requestAnimationFrame(draw);
  }

  function start() {
    if (frame === null) frame = requestAnimationFrame(draw);
    canvas.hidden = false;
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = null;
    canvas.hidden = true;
  }

  const update = () => (reducedMotion() ? stop() : start());
  addEventListener("resize", resize);
  motionQuery.addEventListener("change", update);
  resize();
  update();
}

/* ---------- Easter egg ---------- */

// Typing "furkan" anywhere on a page (not in a form field) spins a GIF in over
// the page. The GIF is 2 MB, so it only loads once the word is typed. It closes
// on a click, Escape or after a few seconds.
function initEasterEgg() {
  let progress = 0;
  let overlay = null;
  document.addEventListener("keydown", (event) => {
    if (overlay) {
      if (event.key === "Escape") close();
      return;
    }
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    progress = advance(progress, event.key);
    if (progress === SECRET.length) {
      progress = 0;
      open();
    }
  });

  function open() {
    overlay = document.createElement("div");
    overlay.className = "easter-egg";
    overlay.innerHTML = '<img class="easter-egg__img" src="/static/img/easter-egg.gif" alt="" width="296" height="642" />';
    overlay.addEventListener("click", close);
    document.body.append(overlay);
    overlay.timer = setTimeout(close, 4000);
  }

  function close() {
    clearTimeout(overlay.timer);
    overlay.remove();
    overlay = null;
  }
}

/* ---------- Timeline ---------- */

// Marks events that are over and the next one, for today in Amsterdam.
function initTimeline(list) {
  const items = [...list.querySelectorAll(".timeline__item")];
  const { past, next } = timelineState(items.map((li) => li.dataset.date ?? null), todayIn("Europe/Amsterdam"));
  items.forEach((li, i) => {
    li.classList.toggle("is-past", past[i]);
    li.classList.toggle("is-next", i === next);
    li.querySelector(".timeline__badge--past").hidden = !past[i];
    li.querySelector(".timeline__badge--next").hidden = i !== next;
  });
}

/* ---------- Presentation ---------- */

// Swaps the cover for the Google Drive viewer on request. The CSS keeps the
// button off small screens, where the viewer is too small to read.
function initPresentation(frame) {
  const button = frame.querySelector("button");
  const note = document.querySelector(".presentation__privacy");
  button.hidden = false;
  note.hidden = false;
  button.addEventListener("click", () => {
    const viewer = document.createElement("iframe");
    viewer.src = frame.dataset.presentation;
    viewer.title = frame.dataset.title;
    viewer.allowFullscreen = true;
    frame.replaceChildren(viewer);
    note.hidden = true;
    // The button is gone, so keyboard focus moves on to the viewer.
    viewer.focus();
  });
}

/* ---------- Next trip (recap) ---------- */

// Plays the flight once, when the block is mostly in view. The CSS only hides
// the parts while .js is set and .is-visible isn't, and only animates when
// reduced motion is off.
function initNextTrip(block) {
  const show = () => block.classList.add("is-visible");
  if (reducedMotion() || !("IntersectionObserver" in window)) return show();
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        show();
        observer.disconnect();
      }
    },
    { threshold: 0.5 }
  );
  observer.observe(block);
}

/* ---------- Contact form ---------- */

// Sends the form to Formspree in the page instead of navigating away. The
// browser's own validation (required, type="email") runs first; without JS
// the form simply posts to Formspree. Texts come from data-msg-* attributes.
function initContactForm(form) {
  const status = form.parentElement.querySelector("[data-contact-status]");
  const button = form.querySelector('[type="submit"]');
  const msg = form.dataset;

  const setStatus = (text, state) => {
    status.textContent = text;
    status.dataset.state = state;
    status.hidden = false;
  };
  const clearFieldErrors = () => {
    form.querySelectorAll("[data-field-error]").forEach((el) => {
      el.hidden = true;
      el.textContent = "";
      form.elements[el.dataset.fieldError]?.removeAttribute("aria-invalid");
    });
  };
  const markField = (name) => {
    const input = form.elements[name];
    const error = form.querySelector(`[data-field-error="${name}"]`);
    if (!input || !error) return false;
    input.setAttribute("aria-invalid", "true");
    error.textContent = msg[`msgField${name[0].toUpperCase()}${name.slice(1)}`] ?? msg.msgFields;
    error.hidden = false;
    return true;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFieldErrors();
    setStatus(msg.msgSending, "busy");
    button.disabled = true;
    form.setAttribute("aria-busy", "true");

    let result;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      // A body that isn't JSON is handled by readFormspreeResponse as "no field errors".
      const body = await response.json().catch((err) => {
        console.warn("Contact form: Formspree answer was not JSON", response.status, err);
        return null;
      });
      result = readFormspreeResponse(response.status, body);
      if (!result.ok) console.error("Contact form: Formspree refused the message", response.status, body);
    } catch (err) {
      console.error("Contact form: could not reach Formspree", err);
      result = { ok: false, fields: [], network: true };
    } finally {
      button.disabled = false;
      form.removeAttribute("aria-busy");
    }

    if (result.ok) {
      form.reset();
      form.hidden = true;
      setStatus(msg.msgSuccess, "success");
      status.focus();
      return;
    }
    const marked = result.fields.filter(markField);
    if (marked.length) {
      setStatus(msg.msgFields, "error");
      form.elements[marked[0]].focus();
    } else {
      setStatus(result.network ? msg.msgNetwork : msg.msgError, "error");
      status.focus();
    }
  });
}

/* ---------- Mobile menu ---------- */

function initMenu() {
  const header = document.querySelector(".site-header");
  const toggle = header?.querySelector(".menu-toggle");
  if (!toggle) return;
  toggle.hidden = false;
  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  // Links to a section on the same page don't load a new page, so close the menu ourselves.
  header.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ---------- Language ---------- */

// Remembers the language you pick, so the root URL sends you there next time.
function initLanguageMemory() {
  document.querySelectorAll(".lang-switch__link").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        localStorage.setItem("lang", link.dataset.lang);
      } catch (err) {
        console.warn("Could not save the language choice; it won't be remembered.", err);
      }
    });
  });
}

/* ---------- Split-flap countdown ---------- */

function initCountdown(board) {
  const target = Date.parse(board.dataset.target);
  if (Number.isNaN(target)) throw new Error(`Invalid countdown target "${board.dataset.target}"`);

  const digitsEl = board.querySelector("[data-countdown-digits]");
  const messageEl = board.querySelector("[data-countdown-message]");
  const spokenEl = board.querySelector("[data-countdown-spoken]");
  const cells = Object.fromEntries(
    UNITS.map((unit) => [unit, [...board.querySelectorAll(`[data-unit="${unit}"] .flap`)]])
  );
  const messageCells = [...messageEl.querySelectorAll(".flap")];
  const messageChars = [...board.dataset.done.replaceAll(" ", "")];

  let shown = null; // digit strings currently on the board
  let spokenMinute = null;
  let finished = false;

  const update = (first) => {
    const parts = remaining(target, Date.now());
    if (parts.done) {
      finish(!first);
      return;
    }
    const next = digits(parts);
    for (const unit of UNITS) {
      const before = shown ? shown[unit] : " ".repeat(next[unit].length);
      for (const i of changedPositions(before, next[unit])) {
        // First render: no flip, so nothing jumps on load.
        setFlap(cells[unit][i], next[unit][i], !first && !reducedMotion());
      }
    }
    shown = next;

    // Screen-reader text changes once a minute; it isn't a live region, so it
    // is read when someone reaches it, not every second.
    const minute = Math.floor((target - Date.now()) / 60000);
    if (minute !== spokenMinute) {
      spokenMinute = minute;
      spokenEl.textContent = data.countdown.spoken
        .replace("{time}", spokenDuration(parts, data.countdown.words, data.locale))
        .replace("{date}", data.countdown.date);
    }
  };

  const finish = (animate) => {
    if (finished) return;
    finished = true;
    digitsEl.hidden = true;
    messageEl.hidden = false;
    spokenEl.textContent = data.countdown.doneSpoken;
    messageCells.forEach((cell, i) => {
      if (animate && !reducedMotion()) {
        setTimeout(() => setFlap(cell, messageChars[i], true), i * 60);
      } else {
        setFlap(cell, messageChars[i], false);
      }
    });
  };

  update(true);
  const tick = () => {
    update(false);
    if (!finished) setTimeout(tick, 1000 - (Date.now() % 1000) + 10);
  };
  if (!finished) setTimeout(tick, 1000 - (Date.now() % 1000) + 10);
}

// Shows a character on one flap. With animation, the old top half falls
// down over the new one, then the new bottom half folds down.
function setFlap(cell, char, animate) {
  const top = cell.querySelector(".flap__half--top .flap__char");
  const bottom = cell.querySelector(".flap__half--bottom .flap__char");
  const old = top.textContent;
  cell.dataset.char = char;
  cell.querySelectorAll(".flap__leaf").forEach((leaf) => leaf.remove());

  if (!animate) {
    top.textContent = char;
    bottom.textContent = char;
    return;
  }

  const leafTop = makeLeaf("top", old);
  const leafBottom = makeLeaf("bottom", char);
  top.textContent = char;
  cell.append(leafTop, leafBottom);

  const duration = 140;
  leafTop.animate([{ transform: "rotateX(0deg)" }, { transform: "rotateX(-90deg)" }], {
    duration,
    easing: "ease-in",
    fill: "forwards",
  });
  leafBottom
    .animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0deg)" }], {
      duration,
      delay: duration,
      easing: "ease-out",
      fill: "both",
    })
    .finished.then(() => {
      // A newer flip may have started in the meantime; only the latest one finishes the cell.
      if (cell.dataset.char !== char) return;
      bottom.textContent = char;
      leafTop.remove();
      leafBottom.remove();
    })
    .catch((err) => {
      // A cancelled animation (the leaf was removed by a newer flip) is expected.
      if (err.name !== "AbortError") throw err;
    });
}

function makeLeaf(half, char) {
  const leaf = document.createElement("span");
  leaf.className = `flap__leaf flap__leaf--${half}`;
  const inner = document.createElement("span");
  inner.className = "flap__char";
  inner.textContent = char;
  leaf.append(inner);
  return leaf;
}

/* ---------- Carousel ---------- */

function initCarousel(root) {
  const viewport = root.querySelector(".carousel__viewport");
  const slides = [...root.querySelectorAll(".carousel__slide")];
  const cards = slides.map((slide) => slide.querySelector(".carousel__card"));
  const status = root.querySelector("[data-carousel-status]");
  const backgrounds = [...document.querySelectorAll(".hero__bg-img")];
  const AUTOPLAY_MS = 5000;

  let index = 0;
  let timer = null;
  let hovering = false;
  let focusWithin = false;

  const go = (to, { announce = false, focus = false } = {}) => {
    index = (to + slides.length) % slides.length;
    // Place every card relative to the active one: 0 in the centre, -1 left,
    // +1 right, the rest hidden further out. Moving "next" slides the row to
    // the left, so the carousel runs left to right through the cards.
    const n = slides.length;
    slides.forEach((slide, i) => {
      const k = ((i - index + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
      slide.style.setProperty("--k", String(k));
      slide.classList.toggle("is-active", k === 0);
      slide.classList.toggle("is-side", Math.abs(k) === 1);
      slide.classList.toggle("is-far", Math.abs(k) > 1);
    });
    // Roving tabindex: Tab reaches one card, the arrow keys move between them.
    cards.forEach((card, i) => (card.tabIndex = i === index ? 0 : -1));
    backgrounds.forEach((bg) => bg.classList.toggle("is-active", bg.dataset.bg === slides[index].dataset.slide));
    if (announce) {
      const label = slides[index].querySelector(".carousel__label").textContent;
      status.textContent = `${label}, ${data.carousel.slideOf.replace("{n}", index + 1).replace("{total}", slides.length)}`;
    }
    if (focus) cards[index].focus({ preventScroll: true });
  };

  // Autoplay stops while the pointer or focus is on the carousel, when the tab
  // is hidden, and entirely with reduced motion.
  const autoplayAllowed = () => !reducedMotion() && !hovering && !focusWithin && !document.hidden;

  const schedule = () => {
    clearTimeout(timer);
    if (autoplayAllowed()) timer = setTimeout(() => {
      go(index + 1);
      schedule();
    }, AUTOPLAY_MS);
  };

  viewport.addEventListener("keydown", (event) => {
    const moves = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    go(moves[event.key], { announce: true, focus: true });
  });

  // Focusing an inactive card (e.g. with a screen reader) makes it the active one.
  cards.forEach((card, i) => card.addEventListener("focus", () => i !== index && go(i)));

  root.addEventListener("mouseenter", () => ((hovering = true), schedule()));
  root.addEventListener("mouseleave", () => ((hovering = false), schedule()));
  root.addEventListener("focusin", () => ((focusWithin = true), schedule()));
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) {
      focusWithin = false;
      schedule();
    }
  });
  document.addEventListener("visibilitychange", schedule);
  motionQuery.addEventListener("change", schedule);

  // Swipe: a horizontal drag of 40px or more moves one card and cancels the click.
  let startX = null;
  let startY = null;
  let swiped = false;
  viewport.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    startY = event.clientY;
    swiped = false;
  });
  viewport.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    startX = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      go(index + (dx < 0 ? 1 : -1), { announce: true });
      schedule();
    }
  });
  viewport.addEventListener("pointercancel", () => (startX = null));
  viewport.addEventListener(
    "click",
    (event) => {
      if (swiped) {
        event.preventDefault();
        swiped = false;
      }
    },
    true
  );
  // Stop the browser from dragging the image/link itself.
  viewport.addEventListener("dragstart", (event) => event.preventDefault());

  go(0);
  schedule();
}
