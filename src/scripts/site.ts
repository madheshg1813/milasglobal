/**
 * Site-wide behaviour, loaded once by the base layout. Plain DOM code, no framework.
 */
import { ENQUIRE_EVENT, type EnquireDetail } from "@/lib/enquire-event";
import { swipeRows } from "./swipe-rows";

/**
 * Scroll reveals: one IntersectionObserver. Elements marked data-reveal /
 * data-reveal-img / data-reveal-once get `is-visible` once, then stop being
 * observed. Without JS the `.js` class is never set, so nothing is hidden.
 */
function revealOnScroll() {
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-img], [data-reveal-once]");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  targets.forEach((el) => io.observe(el));
}

/**
 * Every link marked `data-ask` opens the enquiry form as a popup on the page the visitor is on (src/components/EnquiryDialog.astro).
 * `data-enquire` also fills in the form's "Product Required" field.
 */
function enquiryPopup() {
  const dialog = document.querySelector<HTMLDialogElement>("#enquiry-dialog");
  if (!dialog?.showModal) return;
  const open = (product?: string) => {
    if (!dialog.open) {
      const root = document.documentElement;
      root.style.setProperty("--scrollbar", `${window.innerWidth - root.clientWidth}px`);
      dialog.showModal();
    }
    const detail: EnquireDetail = { product };
    // The form clears the pending value when it applies it, so a click made before the form has loaded is kept.
    window.milasPendingEnquiry = detail;
    window.dispatchEvent(new CustomEvent<EnquireDetail>(ENQUIRE_EVENT, { detail }));
  };

  document.addEventListener("click", (e) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-ask]");
    if (!link) return;
    e.preventDefault();
    open(link.dataset.enquire || undefined);
  });
  dialog.querySelector(".ask-close")!.addEventListener("click", () => dialog.close());
  // A press that starts outside the card closes it. One that starts inside (selecting text) does not.
  dialog.addEventListener("pointerdown", (e) => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) {
      dialog.addEventListener("click", () => dialog.close(), { once: true });
    }
  });
  // Old links to the form on a page (/#enquiry) still reach it.
  if (location.hash === "#enquiry" && !document.getElementById("enquiry")) open();
  // A button pressed while the page was loading.
  window.milasPopupReady = true;
  if (window.milasEarlyPress) open(window.milasEarlyPress.dataset.enquire || undefined);
}

/** Old links with a # in them still reach their section; the # then leaves the address bar, so nobody copies it. */
function cleanAddresses() {
  const strip = () => location.hash && history.replaceState(history.state, "", location.pathname + location.search);
  if (document.readyState === "complete") strip();
  else window.addEventListener("load", () => requestAnimationFrame(strip));
}

/** Copy buttons (rulebook 131): copy the value, show a tick for 1.5 s. */
function copyButtons() {
  document.addEventListener("click", async (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>(".copy-btn[data-copy]");
    if (!btn) return;
    const label = btn.dataset.label ?? "value";
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? "");
    } catch {
      return; // Clipboard blocked: the value stays visible for manual selection.
    }
    btn.dataset.copied = "true";
    btn.setAttribute("aria-label", `${label} copied`);
    window.setTimeout(() => {
      btn.dataset.copied = "false";
      btn.setAttribute("aria-label", `Copy ${label}`);
    }, 1500);
  });
}

/**
 * Marks a visit that started from an ad, so the enquiry form sends it to /thank-you-ads (counted by ad platforms).
 * Click IDs the ad networks add (Google, Microsoft, TikTok, LinkedIn, X), or a paid utm_medium such as
 * cpc or paid_social (tag Meta ads with one: Facebook adds fbclid to ordinary shares too). Kept for the tab's session.
 */
function rememberAdVisit() {
  const q = new URLSearchParams(location.search);
  const clickIds = ["gclid", "gbraid", "wbraid", "msclkid", "ttclid", "li_fat_id", "twclid"];
  const paid = /^(cpc|ppc|cpm|paid|paid[-_ ]?social|paid[-_ ]?search|display|ads?)$/i.test(q.get("utm_medium") ?? "");
  if (!paid && !clickIds.some((k) => q.has(k))) return;
  try {
    sessionStorage.setItem("milas:from-ad", "1");
  } catch {
    /* storage blocked: the visit counts as an ordinary one */
  }
}

rememberAdVisit();
revealOnScroll();
enquiryPopup();
cleanAddresses();
copyButtons();
swipeRows();
