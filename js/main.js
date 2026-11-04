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
  renderTimeline(config.timeline ?? []);
  renderJourney(config.journey ?? []);
  renderStays(config.stays ?? []);
  renderDayTrips(config.dayTrips ?? []);
  renderPartners(config.partners ?? []);
  renderGoodToKnow(config.goodToKnow ?? []);
});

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
          if (!reduceMotion) confetti();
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
  $("#cd-sec").textContent = String(s % 60).padStart(2, "0");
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

function renderTimeline(items) {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Amsterdam" });
  const sorted = [...items].sort((a, b) => a.date.localeCompare(b.date));
  const next = sorted.find((item) => item.date >= today);

  $("#timeline-list").append(
    ...sorted.map((item) => {
      const classes = ["timeline__item"];
      if (item.type === "trip") classes.push("timeline__item--trip");
      if (item.date < today) classes.push("is-past");
      if (item === next) classes.push("is-next");

      const label = EVENT_TYPES[item.type] ?? item.type;
      const meta = [label, item.time].filter(Boolean).join(" · ");
      const time = h("time", "pill", formatDate(item.date));
      time.dateTime = item.date;

      return h(
        "li",
        classes.join(" "),
        h(
          "article",
          "card",
          h("div", "card__head", h("h3", "card__title", item.title), time),
          item === next ? h("p", "timeline__next", "Next up") : null,
          meta ? h("p", "card__meta", meta) : null,
          item.description ? h("p", "card__text", item.description) : null
        )
      );
    })
  );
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
  if (!partners.length) {
    list.append(h("p", "placeholder partners__placeholder", "Our partners will be announced soon"));
    return;
  }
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

function confetti() {
  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const w = innerWidth;
  const h = innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ["#e2ba3e", "#f0d27a", "#e8b50a", "#f6f0e1", "#fffbee", "#8c2f3a"];
  const pieces = Array.from({ length: 180 }, () => ({
    x: w / 2 + (Math.random() - 0.5) * 120,
    y: h * 0.45,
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
