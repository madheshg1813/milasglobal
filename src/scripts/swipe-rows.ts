/**
 * Sideways card rows: a row of position dots under each one, and an automatic advance every 2 seconds
 * while the row is on screen, going back to the start after the end.
 *
 * Phones: every swipe row. Larger screens: only rows marked data-autoplay="always" (the Capabilities track,
 * two rows of cards); elsewhere the rows are plain grids there, the dots are hidden by CSS and nothing moves.
 *
 * Each dot is one stop the row can scroll to: one card on a phone, one column of cards on a wider screen.
 * Auto-advance pauses while the visitor touches, scrolls, hovers or focuses a row (and for a few seconds
 * after), when the row is off screen or the tab is hidden, and never runs for visitors who ask for reduced
 * motion.
 */
const ROWS = ".cap-track, .strengths, .pillars, .bridge-lanes";
const PHONE = window.matchMedia("(max-width: 640px)");
const STILL = window.matchMedia("(prefers-reduced-motion: reduce)");
const STEP_MS = 2000;
const RESUME_MS = 6000;

function setup(row: HTMLElement) {
  // Cards only: decorative extras in the row (hidden on phones, or aria-hidden) get no stop.
  const cards = ([...row.children] as HTMLElement[]).filter(
    (el) => el.getAttribute("aria-hidden") !== "true" && getComputedStyle(el).display !== "none",
  );
  if (cards.length < 2) return;
  const always = row.dataset.autoplay === "always";
  const active = () => always || PHONE.matches;

  const dots = document.createElement("div");
  dots.className = "swipe-dots";
  dots.setAttribute("role", "group");
  dots.setAttribute("aria-label", "Scroll the cards");
  row.after(dots);

  let heldUntil = 0;
  let hovering = false;
  const hold = () => {
    heldUntil = Date.now() + RESUME_MS;
  };

  const maxScroll = () => row.scrollWidth - row.clientWidth;

  /** The scroll positions the row can rest at: each card's (or column's) start, capped at the row's end. */
  let stops: number[] = [];
  let buttons: HTMLButtonElement[] = [];
  let current = -1;

  const go = (i: number) => row.scrollTo({ left: stops[i] ?? 0, behavior: STILL.matches ? "auto" : "smooth" });

  const nearest = () => {
    const x = row.scrollLeft;
    if (x >= maxScroll() - 4) return stops.length - 1;
    let best = 0;
    stops.forEach((s, i) => {
      if (Math.abs(s - x) < Math.abs(stops[best] - x)) best = i;
    });
    return best;
  };

  const mark = () => {
    const i = nearest();
    if (i === current) return;
    current = i;
    buttons.forEach((b, j) => (j === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
  };

  const build = () => {
    const max = maxScroll();
    const start = cards[0].offsetLeft;
    const raw = cards.map((c) => Math.min(Math.round(c.offsetLeft - start), Math.max(0, Math.round(max))));
    // A stop only a few pixels short of the end merges into the end, so no dot moves the row by a sliver.
    const end = Math.max(...raw);
    stops = [...new Set(raw.map((x) => (end - x < 40 ? end : x)))].sort((a, b) => a - b);
    if (stops.length < 2) stops = [0];
    dots.replaceChildren();
    buttons = stops.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "swipe-dot";
      b.setAttribute("aria-label", `Show cards, stop ${i + 1} of ${stops.length}`);
      b.addEventListener("click", () => {
        hold();
        go(i);
      });
      dots.append(b);
      return b;
    });
    dots.hidden = stops.length < 2;
    current = -1;
    mark();
  };

  build();
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(build, 200);
  });

  let framed = false;
  row.addEventListener(
    "scroll",
    () => {
      if (framed) return;
      framed = true;
      requestAnimationFrame(() => {
        framed = false;
        mark();
      });
    },
    { passive: true },
  );

  for (const type of ["pointerdown", "touchstart", "wheel", "focusin"]) {
    row.addEventListener(type, hold, { passive: true });
  }
  row.addEventListener("mouseenter", () => (hovering = true));
  row.addEventListener("mouseleave", () => (hovering = false));

  let visible = false;
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
    },
    { threshold: [0, 0.5] },
  ).observe(row);

  window.setInterval(() => {
    if (!active() || STILL.matches || !visible || hovering || document.hidden || Date.now() < heldUntil) return;
    if (stops.length < 2 || row.contains(document.activeElement)) return;
    const i = nearest();
    go(i >= stops.length - 1 ? 0 : i + 1);
  }, STEP_MS);
}

export function swipeRows() {
  if (!("IntersectionObserver" in window)) return;
  document.querySelectorAll<HTMLElement>(ROWS).forEach(setup);
}
