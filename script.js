/* Shared website interactions. No framework needed. */
(() => {
  "use strict";
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  let theme = "dark";
  // New key makes the redesigned website dark by default, even on old visits.
  try { theme = localStorage.getItem("jeetu-v2-theme") || "dark"; } catch {}
  function setTheme(mode) {
    root.dataset.theme = mode === "light" ? "light" : "dark";
    themeButton?.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", root.dataset.theme === "dark" ? "#0b121e" : "#ffffff");
  }
  setTheme(theme);
  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("jeetu-v2-theme", next); } catch {}
  });
  const nav = document.querySelector(".nav");
  const menu = document.querySelector(".mobile-toggle");
  function closeMenu() {
    nav?.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-label", "Open navigation");
  }
  menu?.addEventListener("click", () => {
    const open = !!nav?.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  const toast = document.querySelector("#toast");
  let timer;
  document.querySelectorAll(".placeholder-link").forEach(a => a.addEventListener("click", e => {
    if (a.getAttribute("href") !== "#") return;
    e.preventDefault();
    if (!toast) return;
    toast.textContent = "This link is a placeholder. The actual profile or contact link will be added soon.";
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => toast.hidden = true, 3500);
  }));
  const dialog = document.querySelector("#image-dialog");
  const image = document.querySelector("#dialog-image");
  const caption = document.querySelector("#dialog-caption");
  document.querySelectorAll(".zoom-image").forEach(button => button.addEventListener("click", () => {
    if (!dialog || !image || !caption) return;
    image.src = button.dataset.image;
    image.alt = button.dataset.caption || "Report image";
    caption.textContent = button.dataset.caption || "";
    if (typeof dialog.showModal === "function") dialog.showModal();
  }));
  dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
