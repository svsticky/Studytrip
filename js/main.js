/* ============================================================
   Study Trip 2027 — interactions
   Config and programme content live in data/trip.json.
   ============================================================ */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ?!-.";
const MIN_FLAPS = 11;

// Labels for timeline items. A type that isn't listed here is shown as written.
const EVENT_TYPES = {
  borrel: "Borrel",
  lunch: "Lunch lecture",
  inhouse: "In-house day",
  trip: "Study trip",
};

const $ = (sel) => document.querySelector(sel);

document.addEventListener("DOMContentLoaded", async () => {
  initNav();

  let config;
  try {
    config = await loadConfig();
  } catch (err) {
    console.error("Could not load data/trip.json", err);
    return;
  }

  bindTripInfo(config.trip);
  initBoard(config);
  renderTimeline(config.timeline ?? [], config.trip.start.slice(0, 10));
  renderJourney(config.journey ?? []);
  renderStays(config.stays ?? []);
  renderDayTrips(config.dayTrips ?? []);
  renderPartners(config.partners ?? []);
  renderGoodToKnow(config.goodToKnow ?? []);
  arrangeDividers();
});

/* ---------- Empty sections ---------- */

// Hides a section that has no real content yet, plus its link in the nav.
function hideSection(id) {
  document.getElementById(id).hidden = true;
  const link = document.querySelector(`.nav__links a[href="#${id}"]`);
  if (link) link.hidden = true;
}

// Shows one wave divider in the right direction between sections of different
// colours, and none between sections of the same colour (see sections.js).
function arrangeDividers() {
  const nodes = [...$("main").children].filter(
    (el) => el.matches("section") || el.classList.contains("wave-divider")
  );
  const dividers = nodes.filter((el) => el.classList.contains("wave-divider"));
  const plan = planDividers(
    nodes.map((el) =>
      el.matches("section")
        ? { type: "section", paper: el.classList.contains("paper--maroon") ? "maroon" : "cream", hidden: el.hidden }
        : { type: "divider" }
    )
  );
  dividers.forEach((el, i) => {
    el.hidden = !plan[i].visible;
    el.classList.toggle("wave-divider--flip", plan[i].flip);
  });
}

async function loadConfig() {
  const res = await fetch("data/trip.json", { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function bindTripInfo(trip) {
  const values = {
    dateLabel: trip.dateLabel,
    originCode: trip.origin?.code,
    originCity: trip.origin?.city,
  };
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const value = values[el.dataset.bind];
    if (value) el.textContent = value;
  });
}

/* ---------- Departure board + countdown ---------- */

function initBoard(config) {
  const tripStart = new Date(config.trip.start).getTime();
  const home = config.trip.origin.city;
  const [firstStop, secondStop] = config.trip.stops;

  const rows = {
    out: createBoard($("#flaps-1")),
    next: createBoard($("#flaps-2")),
    home: createBoard($("#flaps-3")),
  };

  // Flip the rows one after another: first stop, second stop, then home.
  const flip = () => {
    const count = flapCount(firstStop.city, secondStop.city, home);
    rows.out.show(firstStop.city, count, () => {
      rows.next.show(secondStop.city, count, () => {
        rows.home.show(home, count, () => {
          setStatus("Confirmed", true);
        });
      });
    });
  };
  // Small delay so the hero entrance finishes first.
  setTimeout(flip, reduceMotion ? 0 : 900);

  const tick = () => {
    const now = Date.now();
    if (now >= tripStart) {
      $("#countdown-label").textContent = "We're on our way! ✈️";
      $(".countdown__grid").hidden = true;
      return;
    }
    renderCountdown(tripStart - now);
  };
  tick();
  setInterval(tick, 1000);
}

function flapCount(...texts) {
  return Math.max(MIN_FLAPS, ...texts.map((t) => t.length + 2));
}

function renderCountdown(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  $("#cd-days").textContent = Math.floor(s / 86400);
  $("#cd-hours").textContent = String(Math.floor((s / 3600) % 24)).padStart(2, "0");
  $("#cd-min").textContent = String(Math.floor((s / 60) % 60)).padStart(2, "0");
}

function setStatus(text, final = false) {
  const el = $("#board-status");
  el.textContent = text;
  el.classList.toggle("is-final", final);
}

/* ---------- Programme content (from data/trip.json) ---------- */

// Creates an element. Children can be elements or strings; empty ones are skipped.
function h(tag, className, ...children) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...children.filter((child) => child !== null && child !== undefined && child !== ""));
  return el;
}

function formatDate(iso, options = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
}

function cardHead(title, pill, isPlaceholder = false) {
  const heading = h("h3", isPlaceholder ? "card__title card__title--tba" : "card__title", title);
  return h("div", "card__head", heading, pill ? h("span", "pill", pill) : null);
}

/* ---------- Timeline ---------- */

const SVG_NS = "http://www.w3.org/2000/svg";

// Creates an SVG element with the given attributes.
function svg(tag, attrs = {}, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  el.append(...children);
  return el;
}

// Line-art icons (64×64, stroked) shown in a medallion when an event has no image.
const EVENT_ICONS = {
  borrel: [
    "M20 10h24l-2 16a10 10 0 0 1-20 0z",
    "M32 36v16",
    "M22 54h20",
    "M21 18h22",
  ],
  lunch: ["M20 8v18a6 6 0 0 0 12 0V8", "M26 8v48", "M44 8c-6 4-6 18 0 22v26"],
  inhouse: ["M12 56V20l20-10 20 10v36", "M8 56h48", "M24 56V40h16v16", "M22 26h4M38 26h4M22 32h4M38 32h4"],
  // Top view of a plane, nose up; turned to point up-right (see ICON_TRANSFORMS).
  trip: [
    "M32 6c2.4 0 3.6 2.6 3.6 6v12.5L54 35v5l-18.4-5.5V46l6 4.5V55L32 52l-9.6 3v-4.5l6-4.5V34.5L10 40v-5l18.4-10.5V12c0-3.4 1.2-6 3.6-6z",
  ],
  default: ["M32 8l6 18h18l-15 11 6 18-15-11-15 11 6-18L8 26h18z"],
};

const ICON_TRANSFORMS = {
  trip: "rotate(45 32 32)",
};

function medallion(item, index) {
  const art = h("div", "stop__art");
  art.setAttribute("aria-hidden", "true");

  const disc = h("div", "stop__disc");
  if (item.image) {
    // Photos fill the circle; illustrations sit inside it.
    const img = h("img", item.imageStyle === "illustration" ? "stop__img stop__img--illustration" : "stop__img");
    img.src = item.image;
    img.alt = "";
    img.loading = "lazy";
    disc.append(img);
  } else {
    const paths = EVENT_ICONS[item.type] ?? EVENT_ICONS.default;
    disc.append(
      svg(
        "svg",
        { class: "stop__icon", viewBox: "0 0 64 64" },
        svg("g", { transform: ICON_TRANSFORMS[item.type] ?? "" }, ...paths.map((d) => svg("path", { d })))
      )
    );
  }

  // Event type written along the outside of the circle, like "BORREL •".
  const label = (EVENT_TYPES[item.type] ?? item.type ?? "").toUpperCase();
  const arcId = `stop-arc-${index}`;
  const ring = svg(
    "svg",
    { class: "stop__ring", viewBox: "0 0 200 200" },
    svg("path", { id: arcId, d: "M6 100a94 94 0 0 0 188 0", fill: "none" }),
    svg(
      "text",
      {},
      svg("textPath", { href: `#${arcId}`, startOffset: "50%", "text-anchor": "middle" }, label ? `${label} •` : "")
    )
  );

  art.append(disc, ring);
  return art;
}

function renderTimeline(items, departureDate) {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Amsterdam" });
  const sorted = [...items].sort((a, b) => a.date.localeCompare(b.date));
  const next = sorted.find((item) => item.date >= today);
  const list = $("#timeline-list");

  list.append(
    ...sorted.map((item, index) => {
      const classes = ["stop"];
      if (item.type === "trip") classes.push("stop--trip");
      if (item.date === departureDate && item.type === "trip") classes.push("stop--departure");
      if (item.date < today) classes.push("is-past");
      if (item === next) classes.push("is-next");

      const label = EVENT_TYPES[item.type] ?? item.type;
      const time = h("time", "stop__date", formatDate(item.date, { day: "numeric", month: "short" }));
      time.dateTime = item.date;
      const year = h("span", "stop__year", item.date.slice(0, 4));
      const meta = [item.time].filter(Boolean).join(" · ");

      return h(
        "li",
        classes.join(" "),
        medallion(item, index),
        h(
          "div",
          "stop__text",
          item === next ? h("p", "stop__next", "Next up") : null,
          h("p", "stop__when", time, " ", year),
          h("h3", "stop__title", item.title),
          label ? h("p", "sr-only", label) : null,
          meta ? h("p", "stop__meta", meta) : null,
          item.description ? h("p", "stop__desc", item.description) : null
        )
      );
    })
  );

  initTimelinePath(
    list,
    sorted.map((item) => item.date),
    today
  );
}

// Draws the line through the medallions: solid for the part already travelled,
// dotted for what is still ahead, with a "Today" marker in between.
// The whole line is revealed while scrolling. Geometry lives in timeline-path.js.
function initTimelinePath(list, dates, today) {
  const stops = [...list.querySelectorAll(".stop")];
  if (stops.length === 0) return;

  const revealPath = svg("path", { class: "timeline__reveal" });
  const mask = svg("mask", { id: "timeline-reveal", maskUnits: "userSpaceOnUse" }, revealPath);
  const pastPath = svg("path", { class: "timeline__path" });
  const futurePath = svg("path", { class: "timeline__path timeline__path--ahead" });
  const marker = svg("circle", { class: "timeline__today", r: 7 });
  const markerLabel = svg("text", { class: "timeline__today-label" }, "Today");
  const canvas = svg(
    "svg",
    { class: "timeline__line", "aria-hidden": "true", focusable: "false" },
    svg("defs", {}, mask),
    svg("g", { mask: "url(#timeline-reveal)" }, futurePath, pastPath, marker, markerLabel)
  );
  const wrap = list.parentElement;
  wrap.prepend(canvas);

  const location = todayLocation(dates, today);
  let length = 0;
  let centres = [];

  const layout = () => {
    const box = wrap.getBoundingClientRect();
    const { width, height } = box;
    canvas.setAttribute("viewBox", `0 0 ${width} ${height}`);
    for (const [key, value] of Object.entries({ x: -40, y: -40, width: width + 80, height: height + 80 })) {
      mask.setAttribute(key, value);
    }

    centres = stops.map((stop) => {
      const r = stop.querySelector(".stop__disc").getBoundingClientRect();
      return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
    });

    const segments = timelineSegments(centres, height);
    const { past, future, point } = splitAtToday(segments, location);
    pastPath.setAttribute("d", segmentsToPath(past));
    futurePath.setAttribute("d", segmentsToPath(future));
    marker.setAttribute("cx", point.x);
    marker.setAttribute("cy", point.y);
    // Label on the roomier side of the marker.
    const leftSide = point.x > width / 2;
    markerLabel.setAttribute("x", point.x + (leftSide ? -14 : 14));
    markerLabel.setAttribute("y", point.y + 5);
    markerLabel.setAttribute("text-anchor", leftSide ? "end" : "start");

    revealPath.setAttribute("d", segmentsToPath(segments));
    length = revealPath.getTotalLength();
    revealPath.style.strokeDasharray = `${length}`;
    update();
  };

  const update = () => {
    if (reduceMotion) {
      revealPath.style.strokeDashoffset = "0";
      stops.forEach((stop) => stop.classList.add("is-reached"));
      return;
    }
    // The line is drawn down to roughly 70% of the viewport height.
    const box = wrap.getBoundingClientRect();
    const reach = window.innerHeight * 0.7 - box.top;
    const progress = Math.max(0, Math.min(1, reach / box.height));
    revealPath.style.strokeDashoffset = `${length * (1 - progress)}`;
    stops.forEach((stop, i) => stop.classList.toggle("is-reached", reach >= centres[i].y - 40));
    celebrateDeparture();
  };

  // Confetti bursts from the departure (17 April) medallion the first time the line reaches it.
  const departure = list.querySelector(".stop--departure");
  let celebrated = false;
  const celebrateDeparture = () => {
    if (!departure || celebrated || !departure.classList.contains("is-reached")) return;
    celebrated = true;
    const r = departure.querySelector(".stop__disc").getBoundingClientRect();
    confetti({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  let frame = 0;
  const schedule = (fn) => () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fn);
  };

  layout();
  new ResizeObserver(schedule(layout)).observe(wrap);
  window.addEventListener("scroll", schedule(update), { passive: true });
  // Web fonts and images change the layout after first paint.
  document.fonts?.ready.then(layout);
  list.querySelectorAll("img").forEach((img) => img.addEventListener("load", schedule(layout)));
}

function detail(label, value) {
  return h("div", null, h("dt", null, label), h("dd", value ? null : "is-tba", value || "TBA"));
}

function renderJourney(legs) {
  $("#journey-list").append(
    ...legs.map((leg) =>
      h(
        "article",
        "card",
        cardHead(leg.label, leg.date ? formatDate(leg.date) : "Date TBA"),
        h(
          "div",
          "flight__route",
          h("div", null, h("span", "flight__code", leg.from.code), h("span", "flight__city", leg.from.city)),
          h("span", "flight__arrow", "→"),
          h("div", null, h("span", "flight__code", leg.to.code), h("span", "flight__city", leg.to.city))
        ),
        h(
          "dl",
          "details",
          detail("Departure", leg.departure),
          detail("Arrival", leg.arrival),
          detail(leg.mode === "train" ? "Train" : "Flight", leg.number)
        )
      )
    )
  );
}

function photo(item) {
  const img = h("img");
  img.src = item.src;
  img.alt = item.alt ?? "";
  img.loading = "lazy";
  return img;
}

function externalLink(href, text) {
  const link = h("a", "card__link", text);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function renderStays(stays) {
  if (!stays.some((stay) => stay.name)) return hideSection("stay");
  $("#stay-list").append(
    ...stays.map((stay) => {
      const illustration = h("img", "stay__illustration");
      illustration.src = stay.illustration;
      illustration.alt = "";

      const mapUrl = stay.address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stay.address)}`
        : null;

      return h(
        "article",
        "card stay",
        h("div", "stay__banner", illustration, h("h3", "stay__city", stay.city)),
        h(
          "div",
          "stay__body",
          cardHead(stay.name ?? "Accommodation to be announced", stay.dates, !stay.name),
          stay.description ? h("p", "card__text", stay.description) : null,
          stay.address ? h("p", "card__meta", stay.address) : null,
          mapUrl ? externalLink(mapUrl, "Open in Google Maps") : null,
          stay.url ? externalLink(stay.url, "Visit website") : null,
          stay.photos?.length
            ? h("div", "stay__photos", ...stay.photos.map(photo))
            : h("p", "placeholder", "Photos coming soon")
        )
      );
    })
  );
}

function renderDayTrips(trips) {
  if (!trips.some((trip) => trip.title)) return hideSection("daytrips");
  $("#daytrip-list").append(
    ...trips.map((trip, i) => {
      const image = trip.photo ? photo({ src: trip.photo, alt: trip.title }) : null;
      if (image) image.className = "card__photo";
      return h(
        "article",
        "card",
        image,
        cardHead(trip.title ?? "To be announced", `Option ${i + 1}`, !trip.title),
        trip.date ? h("p", "card__meta", formatDate(trip.date)) : null,
        trip.description ? h("p", "card__text", trip.description) : null
      );
    })
  );
}

function renderPartners(partners) {
  const list = $("#partner-list");
  if (!partners.length) return hideSection("partners");
  list.append(
    ...partners.map((partner) => {
      let content = partner.name;
      if (partner.logo) {
        content = h("img");
        content.src = partner.logo;
        content.alt = partner.name;
        content.loading = "lazy";
      }
      if (!partner.url) return h("div", "partner", content);
      const link = h("a", "partner", content);
      link.href = partner.url;
      link.target = "_blank";
      link.rel = "noopener";
      return link;
    })
  );
}

function renderGoodToKnow(items) {
  if (!items.length) return;
  $("#good-to-know").hidden = false;
  $("#good-to-know-list").append(
    ...items.map((item) => h("article", "card", cardHead(item.title), h("p", "card__text", item.text)))
  );
}

/* ---------- Split-flap board ---------- */

function createBoard(container) {
  let flaps = [];

  const build = (count) => {
    container.innerHTML = "";
    flaps = Array.from({ length: count }, () => {
      const el = document.createElement("span");
      el.className = "flap";
      container.appendChild(el);
      return el;
    });
  };

  const setChar = (el, ch) => {
    el.textContent = ch === " " ? "" : ch;
    if (reduceMotion) return;
    el.classList.remove("is-flipping");
    void el.offsetWidth;
    el.classList.add("is-flipping");
  };

  const centered = (text, count) => {
    const pad = Math.floor((count - text.length) / 2);
    return text.padStart(text.length + pad).padEnd(count).split("");
  };

  // Flip every flap through random characters until it lands on its target.
  const flipTo = (text, done) => {
    const target = centered(text.toUpperCase(), flaps.length);
    if (reduceMotion) {
      flaps.forEach((el, i) => setChar(el, target[i]));
      done?.();
      return;
    }
    let remaining = flaps.length;
    flaps.forEach((el, i) => {
      let steps = 6 + Math.floor(Math.random() * 6) + i * 2;
      const step = () => {
        if (steps-- <= 0) {
          setChar(el, target[i]);
          if (--remaining === 0) done?.();
          return;
        }
        setChar(el, FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)]);
        setTimeout(step, 55);
      };
      step();
    });
  };

  return {
    show(text, count, done) {
      build(count);
      flipTo(text, done);
    },
  };
}

/* ---------- Nav ---------- */

function initNav() {
  const nav = $(".nav");
  const update = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Confetti ---------- */

// Bursts confetti from origin (viewport coordinates); defaults to the middle of the screen.
function confetti(origin) {
  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const w = innerWidth;
  const h = innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const from = origin ?? { x: w / 2, y: h * 0.45 };

  const colors = ["#e2ba3e", "#f0d27a", "#e8b50a", "#f6f0e1", "#fffbee", "#8c2f3a"];
  const pieces = Array.from({ length: 180 }, () => ({
    x: from.x + (Math.random() - 0.5) * 120,
    y: from.y,
    vx: (Math.random() - 0.5) * 16,
    vy: Math.random() * -16 - 4,
    size: Math.random() * 7 + 4,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  let frame = 0;
  const loop = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of pieces) {
      p.vy += 0.35;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    if (++frame < 240) requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, w, h);
  };
  loop();
}
