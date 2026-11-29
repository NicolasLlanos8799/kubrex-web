(() => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#mobile-nav");

  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
    menu.hidden = true;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    menu.hidden = isOpen;
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 821px)").matches) closeMenu();
  });
})();

(() => {
  const root = document.documentElement;
  const loader = document.querySelector("#loader");
  if (!loader) { root.classList.remove("is-loading"); return; }

  const MIN_MS = 1900;
  const MAX_MS = 6000;
  const start = performance.now();
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    loader.classList.add("is-done");
    root.classList.remove("is-loading");
    setTimeout(() => loader.remove(), 900);
  };

  const ready = () => setTimeout(finish, Math.max(0, MIN_MS - (performance.now() - start)));

  if (document.readyState === "complete") ready();
  else window.addEventListener("load", ready, { once: true });

  setTimeout(finish, MAX_MS);
})();

const currentYear = document.getElementById('current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();
