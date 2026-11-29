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

/* Hero: spray mist drawn over the hero image and driven by scroll (mobile only) */
(() => {
  const wrap = document.querySelector(".hero-scroll");
  const hero = document.querySelector(".hero-scroll .hero");
  const canvas = document.querySelector(".hero-fx");
  if (!wrap || !hero || !canvas) return;

  const ctx = canvas.getContext("2d");
  const mobile = window.matchMedia("(max-width: 820px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Hero image geometry (assets/hero-mobile.webp) and nozzle tip, in image pixels */
  const IMG_W = 941, IMG_H = 1672, NOZZLE_X = 432, NOZZLE_Y = 1090, POS_X = 0.62, POS_Y = 0.5;

  /* Deterministic pseudo-random numbers so the animation can be scrubbed back and forth */
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const puffs = Array.from({ length: 78 }, () => ({
    birth: rnd() * 0.7, life: 0.38 + rnd() * 0.32, reach: 120 + rnd() * 300,
    spread: (rnd() - 0.5) * 1.2, rise: 70 + rnd() * 300, size: 16 + rnd() * 26,
    grow: 60 + rnd() * 130, peak: 0.08 + rnd() * 0.13, wob: rnd() * 6.283
  }));
  const drops = Array.from({ length: 70 }, () => ({
    phase: rnd(), spread: (rnd() - 0.5) * 0.9, speed: 0.8 + rnd() * 1.4, size: 0.6 + rnd() * 1.2
  }));

  let W = 0, H = 0, scale = 1, nx = 0, ny = 0, target = 0, current = 0, raf = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.max(W / IMG_W, H / IMG_H);
    nx = -(IMG_W * scale - W) * POS_X + NOZZLE_X * scale;
    ny = -(IMG_H * scale - H) * POS_Y + NOZZLE_Y * scale;
    hero.style.setProperty("--fx-x", nx + "px");
    hero.style.setProperty("--fx-y", ny + "px");
    wrap.style.setProperty("--fx-x", nx + "px");
  };

  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const mist = (x, y, r, a) => {
    if (a <= 0.002) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(226,235,246,${a})`);
    g.addColorStop(0.55, `rgba(205,218,234,${a * 0.45})`);
    g.addColorStop(1, "rgba(190,205,225,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
  };

  const draw = (p) => {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "screen";
    const s = scale, dx = -0.92, dy = 0.39;            // spray direction: left and slightly down
    const power = smooth(0, 0.18, p);

    /* Continuous cone of fine mist leaving the nozzle */
    for (let k = 0; k < 16; k++) {
      const d = (k + 1) * 16 * s * (0.6 + power * 0.7);
      mist(nx + dx * d, ny + dy * d, (10 + k * 5.5) * s, 0.05 * power * (1 - k / 18));
    }

    /* Drifting smoke puffs: born at the nozzle, they spread, rise and fade */
    for (const q of puffs) {
      const t = (p - q.birth) / q.life;
      if (t <= 0 || t >= 1) continue;
      const e = 1 - Math.pow(1 - t, 2);
      const ang = Math.atan2(dy, dx) + q.spread * (0.4 + t);
      const d = e * q.reach * s;
      const x = nx + Math.cos(ang) * d + Math.sin(t * 5 + q.wob) * 8 * s;
      const y = ny + Math.sin(ang) * d - t * t * q.rise * s;
      mist(x, y, (q.size + t * q.grow) * s, q.peak * smooth(0, 0.3, t) * Math.pow(Math.sin(Math.PI * t), 0.9));
    }

    /* Fine droplets streaming along the cone */
    ctx.fillStyle = "#fff";
    for (const q of drops) {
      const u = (q.phase + p * q.speed * 2.2) % 1;
      const d = u * 300 * s;
      const ang = Math.atan2(dy, dx) + q.spread * u;
      ctx.globalAlpha = Math.max(0, (1 - u) * 0.75 * power);
      ctx.beginPath();
      ctx.arc(nx + Math.cos(ang) * d, ny + Math.sin(ang) * d, q.size * s * 1.2, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  };

  const progress = () => {
    const total = wrap.offsetHeight - hero.offsetHeight;
    if (total <= 0) return 0;
    return Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
  };

  const render = () => {
    raf = 0;
    current += (target - current) * 0.2;
    if (Math.abs(target - current) < 0.001) current = target;
    hero.style.setProperty("--fx-p", current.toFixed(4));
    draw(current);
    if (current !== target) raf = requestAnimationFrame(render);
  };

  const update = () => {
    if (!mobile.matches || reduced.matches) return;
    target = progress();
    if (!raf) raf = requestAnimationFrame(render);
  };

  const sync = () => { if (mobile.matches && !reduced.matches) { resize(); update(); } };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", sync);
  mobile.addEventListener("change", sync);
  sync();
})();
