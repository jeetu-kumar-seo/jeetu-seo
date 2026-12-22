/* Shared website behavior. No libraries or build step required. */
(() => {
  "use strict";
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  let theme = "light";
  try { theme = localStorage.getItem("jeetu-theme") || "light"; } catch {}
  const applyTheme = (mode) => {
    root.dataset.theme = mode === "dark" ? "dark" : "light";
    if (themeButton) themeButton.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  };
  applyTheme(theme);
  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("jeetu-theme", next); } catch {}
  });
  const toggle = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".nav");
  const closeNav = () => {
    nav?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open navigation");
  };
  toggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(!!open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeNav(); });
  const toast = document.querySelector("#toast");
  let toastTimer;
  // Dummy profile and contact links: replace href="#" and REMOVE placeholder-link class when ready.
  document.querySelectorAll("a.placeholder-link").forEach(a => a.addEventListener("click", e => {
    if (a.getAttribute("href") !== "#") return;
    e.preventDefault();
    if (!toast) return;
    toast.textContent = "This link is a placeholder. The actual profile or contact link will be added soon.";
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.hidden = true, 4000);
  }));
  const dialog = document.querySelector("#image-dialog");
  const dialogImage = document.querySelector("#dialog-image");
  const dialogCaption = document.querySelector("#dialog-caption");
  if (dialog && dialogImage && dialogCaption) {
    document.querySelectorAll(".zoom-image").forEach(btn => btn.addEventListener("click", () => {
      dialogImage.src = btn.dataset.image;
      dialogImage.alt = btn.dataset.caption || "Credential image";
      dialogCaption.textContent = btn.dataset.caption || "";
      if (typeof dialog.showModal === "function") dialog.showModal();
    }));
    dialog.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  }
  // Portfolio filtering and keyword search work together.
  const cards = [...document.querySelectorAll("[data-project]")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  const search = document.querySelector("#project-search");
  const counter = document.querySelector(".project-count");
  const empty = document.querySelector(".empty-state");
  let active = "all";
  const render = () => {
    const term = (search?.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const match = (active === "all" || card.dataset.type === active) && (!term || card.textContent.toLowerCase().includes(term));
      card.hidden = !match;
      if (match) visible++;
    });
    if (counter) counter.textContent = visible + (visible === 1 ? " project" : " projects");
    if (empty) empty.hidden = visible !== 0;
  };
  filters.forEach(btn => btn.addEventListener("click", () => {
    active = btn.dataset.filter;
    filters.forEach(b => {
      const selected = b === btn;
      b.classList.toggle("active", selected);
      b.setAttribute("aria-pressed", String(selected));
    });
    render();
  }));
  search?.addEventListener("input", render);
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
  const toTop = document.querySelector(".back-top");
  window.addEventListener("scroll", () => { if (toTop) toTop.hidden = window.scrollY < 600; }, { passive: true });
  toTop?.addEventListener("click", () => window.scrollTo({top:0, behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}));
})();
