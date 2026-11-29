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

/* Hero (mobile): the hero image becomes a small scroll-driven scene.
   - plate: the hero image without the gun, gun: the gun/hand cut-out that moves like in the reference video,
   - smoke: the video's smoke (black background) blended with "screen". At rest everything matches the original image. */
(() => {
  const wrap = document.querySelector(".hero-scroll");
  const hero = document.querySelector(".hero-scroll .hero");
  const stage = document.querySelector(".hero-stage");
  const video = document.querySelector(".hero-video");
  if (!wrap || !hero || !stage || !video) return;

  const mobile = window.matchMedia("(max-width: 820px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const IMG_W = 941, IMG_H = 1672, POS_X = 0.62, POS_Y = 0.5, DURATION = 4;
  /* Gun motion tracked from the reference video (12 samples per second, image pixels / degrees) */
  const TH = [0.0, -0.127, -0.349, -0.605, -0.86, -1.093, -1.249, -1.349, -1.454, -1.591, -1.743, -1.885, -2.01, -2.147, -2.318, -2.541, -2.852, -3.197, -3.549, -3.887, -4.184, -4.4, -4.572, -4.695, -4.824, -5.022, -5.262, -5.503, -5.67, -5.719, -5.624, -5.43, -5.181, -4.954, -4.764, -4.595, -4.426, -4.27, -4.141, -4.033, -3.934, -3.866, -3.825, -3.805, -3.787, -3.806, -3.887, -3.968, -4.045];
  const TX = [0.0, 0.22, 0.61, 0.83, 0.31, -0.89, -2.94, -5.7, -8.79, -11.63, -14.42, -17.23, -20.06, -22.87, -25.5, -27.88, -30.21, -32.37, -34.45, -36.56, -38.71, -40.68, -42.54, -44.09, -44.99, -44.94, -43.99, -42.31, -39.99, -37.48, -35.04, -32.39, -29.46, -26.31, -22.83, -19.08, -15.35, -11.64, -7.96, -4.28, -0.22, 3.88, 7.98, 12.01, 15.96, 19.52, 23.2, 26.18, 28.46];
  const TY = [0.0, 0.62, 1.68, 2.98, 4.4, 5.7, 6.71, 7.46, 8.2, 9.02, 9.99, 11.03, 12.12, 13.31, 14.67, 16.3, 18.52, 20.96, 23.43, 25.85, 28.03, 29.67, 31.12, 32.48, 33.88, 35.44, 37.09, 38.57, 39.52, 39.75, 39.26, 38.17, 36.78, 35.49, 34.44, 33.62, 33.0, 32.55, 32.26, 32.13, 32.25, 32.56, 33.09, 33.73, 34.51, 35.4, 36.56, 37.57, 38.45];

  let scale = 1, target = 0, current = 0, raf = 0, loaded = false, started = false;
  let imagesReady = 0, videoReady = false;

  const layout = () => {
    const W = hero.clientWidth, H = hero.clientHeight;
    scale = Math.max(W / IMG_W, H / IMG_H);
    const sw = IMG_W * scale, sh = IMG_H * scale;
    Object.assign(stage.style, { width: sw + "px", height: sh + "px", left: -(sw - W) * POS_X + "px", top: -(sh - H) * POS_Y + "px" });
  };

  const sample = (arr, f) => {
    const i = Math.min(arr.length - 1, Math.max(0, Math.floor(f)));
    const j = Math.min(arr.length - 1, i + 1);
    return arr[i] + (arr[j] - arr[i]) * (f - i);
  };

  const progress = () => {
    const total = wrap.offsetHeight - hero.offsetHeight;
    if (total <= 0) return 0;
    return Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
  };

  const render = () => {
    raf = 0;
    current += (target - current) * 0.18;
    if (Math.abs(target - current) < 0.0005) current = target;
    const time = current * DURATION;
    const f = time * 12;
    stage.style.setProperty("--gx", sample(TX, f) * scale + "px");
    stage.style.setProperty("--gy", sample(TY, f) * scale + "px");
    stage.style.setProperty("--gr", sample(TH, f) + "deg");
    if (videoReady && video.readyState >= 2 && video.duration) {
      const t = Math.min(time, video.duration - 0.05);
      if (Math.abs(video.currentTime - t) > 0.004) video.currentTime = t;
    }
    video.style.opacity = videoReady ? "1" : "0";
    if (current !== target) raf = requestAnimationFrame(render);
  };

  const update = () => {
    if (!mobile.matches || reduced.matches || !started) return;
    target = progress();
    if (!raf) raf = requestAnimationFrame(render);
  };

  const start = () => {
    if (started) return;
    started = true;
    layout();
    hero.classList.add("fx-ready");
    update();
  };

  const load = () => {
    if (loaded) return;
    loaded = true;
    stage.querySelectorAll("img").forEach((img) => {
      const done = () => { if (++imagesReady === 2) start(); };
      if (img.complete && img.naturalWidth) done();
      else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", () => {}, { once: true }); }
    });
    const mp4 = document.createElement("source");
    mp4.src = video.dataset.mp4; mp4.type = "video/mp4";
    const webm = document.createElement("source");
    webm.src = video.dataset.webm; webm.type = "video/webm";
    video.append(mp4, webm);
    video.addEventListener("loadeddata", () => { videoReady = true; update(); }, { once: true });
    video.preload = "auto";
    video.load();
  };

  const sync = () => {
    if (mobile.matches && !reduced.matches) { load(); if (started) { layout(); update(); } }
    else hero.classList.remove("fx-ready"), started = false;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", sync);
  mobile.addEventListener("change", sync);
  sync();
})();
