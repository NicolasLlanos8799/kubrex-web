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
  /* Already seen in this visit (e.g. coming back from the gallery): skip the intro */
  try {
    if (sessionStorage.getItem("kubrex-loaded")) { loader.remove(); root.classList.remove("is-loading"); return; }
  } catch (e) {}

  const MIN_MS = 1900;
  const MAX_MS = 20000;      // never block the page longer than this on a slow connection
  const start = performance.now();
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    try { sessionStorage.setItem("kubrex-loaded", "1"); } catch (e) {}
    loader.classList.add("is-done");
    root.classList.remove("is-loading");
    setTimeout(() => loader.remove(), 900);
  };

  const pageLoaded = new Promise((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", resolve, { once: true });
  });
  const minTime = new Promise((resolve) => setTimeout(resolve, Math.max(0, MIN_MS - (performance.now() - start))));

  /* The loader stays until the page, the minimum animation time and the heavy hero video are all ready. */
  const heroReady = Promise.resolve().then(() => window.kubrexHeroReady);   // read after the whole script ran
  Promise.all([pageLoaded, minTime, heroReady]).then(finish, finish);
  setTimeout(finish, MAX_MS);
})();

const currentYear = document.getElementById('current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();

/* Hero: spray video scrubbed by scroll (mobile and desktop, each with its own video). The hero image is the video's own first frame, so it starts seamlessly. */
(() => {
  const wrap = document.querySelector(".hero-scroll");
  const hero = document.querySelector(".hero-scroll .hero");
  const video = document.querySelector(".hero-video");
  if (!wrap || !hero || !video) return;

  const mobile = window.matchMedia("(max-width: 820px)");   // picks which video file is used
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let target = 0, current = 0, raf = 0, loaded = false, ready = false;

  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  const progress = () => {
    const total = wrap.offsetHeight - hero.offsetHeight;
    if (total <= 0) return 0;
    return Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
  };

  const render = () => {
    raf = 0;
    current += (target - current) * 0.2;
    if (Math.abs(target - current) < 0.001) current = target;
    if (video.readyState >= 2 && video.duration) {
      const t = current * (video.duration - 0.05);
      if (Math.abs(video.currentTime - t) > 0.005) video.currentTime = t;
    }
    video.style.opacity = ready ? "1" : "0";
    if (current !== target) raf = requestAnimationFrame(render);
  };

  const update = () => {
    if (reduced.matches) return;
    target = progress();
    if (!raf) raf = requestAnimationFrame(render);
  };

  /* Resolved when the video is fully downloaded and decodable (or when it is not needed / fails). */
  let resolveHero;
  window.kubrexHeroReady = new Promise((resolve) => { resolveHero = resolve; });

  const load = () => {
    if (loaded) return;
    loaded = true;
    const mp4 = video.canPlayType("video/mp4");
    const d = video.dataset;
    const url = mobile.matches ? (mp4 ? d.mp4 : d.webm) : (mp4 ? d.mp4Desktop : d.webmDesktop);
    const onReady = () => { ready = true; update(); resolveHero(); };
    const direct = () => {            // fallback: let the browser stream it
      video.addEventListener("loadeddata", onReady, { once: true });
      video.addEventListener("error", () => resolveHero(), { once: true });
      video.src = url; video.preload = "auto"; video.load();
    };
    video.addEventListener("loadeddata", onReady, { once: true });
    video.addEventListener("error", () => resolveHero(), { once: true });
    // Download the whole file first so scrubbing never waits on the network
    fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then((blob) => { video.src = URL.createObjectURL(blob); video.preload = "auto"; video.load(); })
      .catch(() => { video.removeEventListener("loadeddata", onReady); direct(); });
  };

  const sync = () => {
    if (!reduced.matches) { load(); update(); }
    else resolveHero();
  };

  /* "Conocé nuestras soluciones": on mobile, simulate a smooth scroll down to the section.
     Scrolling through the pinned hero scrubs the video, so the animation plays along the way. */
  const cta = document.querySelector(".hero-link");
  let playing = null;

  const stopPlaying = () => { if (playing) { playing(); playing = null; } };
  const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

  const playHero = (section) => {
    const doc = document.documentElement;
    const offset = parseFloat(getComputedStyle(doc).scrollPaddingTop) || 0;
    const startY = window.scrollY;
    const endY = Math.max(0, section.getBoundingClientRect().top + startY - offset);
    const distance = endY - startY;
    if (distance < 4) return;
    const duration = Math.min(2800, Math.max(1000, distance * 1.35));
    const t0 = performance.now();
    let frame = 0, cancelled = false;
    doc.style.scrollBehavior = "auto";
    const events = ["wheel", "touchstart", "mousedown", "keydown"];
    const cancel = () => {
      cancelled = true; cancelAnimationFrame(frame);
      doc.style.scrollBehavior = ""; events.forEach((n) => window.removeEventListener(n, stopPlaying));
    };
    playing = cancel;
    events.forEach((n) => window.addEventListener(n, stopPlaying, { passive: true, once: true }));

    const step = (now) => {
      if (cancelled) return;
      const k = Math.min(1, (now - t0) / duration);
      window.scrollTo(0, startY + distance * easeInOut(k));
      if (k < 1) frame = requestAnimationFrame(step);
      else { cancel(); playing = null; }
    };
    frame = requestAnimationFrame(step);
  };

  if (cta) {
    cta.addEventListener("click", (event) => {
      const section = document.querySelector(cta.getAttribute("href"));
      if (!section || reduced.matches || !ready) return;   // otherwise: normal anchor jump
      event.preventDefault();
      stopPlaying();
      playHero(section);
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", sync);
  sync();
})();

/* Header stays fixed; it gets a solid backdrop once the page is scrolled */
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const sync = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", sync, { passive: true });
  sync();
})();

/* Process section: staged reveals + scroll-linked connector line */
(() => {
  const section = document.querySelector(".process");
  if (!section || !("IntersectionObserver" in window)) return;
  const targets = section.querySelectorAll(".process-heading > div, .process-lead, .process-step");
  section.classList.add("pv3");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.25, rootMargin: "0px 0px -6% 0px" });
  targets.forEach((t) => io.observe(t));

  const seq = section.querySelector(".process-sequence");
  const steps = seq ? Array.from(seq.querySelectorAll(".process-step")) : [];
  const desktop = window.matchMedia("(min-width: 821px)");
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const line = () => {
    if (!desktop.matches) { steps.forEach((s) => { s.style.removeProperty("--fill"); s.classList.add("is-reached"); }); return; }
    const r = seq.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh * 0.85 - r.top) / (vh * 0.55));
    steps.forEach((s, i) => {
      const f = clamp(p * steps.length - i);
      s.style.setProperty("--fill", f.toFixed(3));
      s.classList.toggle("is-reached", f > 0.02);
    });
  };
  window.addEventListener("scroll", line, { passive: true });
  window.addEventListener("resize", line);
  line();
})();

/* Process carousel (mobile): counter + progress bar that follow the swipe */
(() => {
  const seq = document.querySelector(".process-sequence");
  if (!seq) return;
  const steps = seq.querySelectorAll(".process-step");
  const bar = document.createElement("div");
  bar.className = "process-progress";
  bar.innerHTML = '<span class="process-progress-count">01 / 0' + steps.length + '</span><span class="process-progress-track"><span class="process-progress-bar"></span></span><span class="process-progress-hint">DESLIZÁ</span>';
  seq.insertAdjacentElement("afterend", bar);
  const count = bar.querySelector(".process-progress-count");
  const fill = bar.querySelector(".process-progress-bar");
  const update = () => {
    const max = seq.scrollWidth - seq.clientWidth;
    const ratio = max > 0 ? seq.scrollLeft / max : 0;
    const idx = Math.min(steps.length - 1, Math.round(ratio * (steps.length - 1)));
    count.textContent = "0" + (idx + 1) + " / 0" + steps.length;
    fill.style.width = (100 / steps.length + ratio * (100 - 100 / steps.length)) + "%";
  };
  seq.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

/* Network band: reveal on scroll */
(() => {
  const el = document.querySelector(".network");
  if (!el || !("IntersectionObserver" in window)) return;
  el.classList.add("rv");
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { el.classList.add("is-in"); io.disconnect(); }
  }, { threshold: 0.3 });
  io.observe(el);
})();

/* Scroll motion: progress bar, section reveals, image parallax, card zoom and the "coating" wipe */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 820px)");
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const smooth = (x) => { const t = clamp(x); return t * t * (3 - 2 * t); };

  const bar = document.querySelector(".scroll-progress");
  const parallax = [];
  const zooms = [];
  const coats = [];

  if (!reduced) {
    /* Reveal on scroll (classes are added by JS, so without JS everything stays visible) */
    if ("IntersectionObserver" in window) {
      const selectors = [
        ".applications-heading > *", ".application-card", ".applications-foot",
        ".technology-topline", ".technology-copy > *",
        ".about-topline", ".about-copy > *",
        ".contact-heading > *", ".contact-card", ".footer-main"
      ];
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          io.unobserve(el);
          el.classList.add("is-in");
          // once the transition is over, drop the helper classes so hover styles etc. go back to normal
          setTimeout(() => { el.classList.remove("rvl", "is-in"); el.style.removeProperty("--rv-d"); }, 2200);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      selectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el, i) => {
          el.style.setProperty("--rv-d", (i % 3) * 0.1 + "s");
          el.classList.add("rvl");
          io.observe(el);
        });
      });
    }

    document.querySelectorAll(".technology-visual > img, .about-visual img").forEach((img) => {
      img.classList.add("px-img");
      parallax.push(img);
    });
    document.querySelectorAll(".application-card > img, .application-card > .application-image-gallery").forEach((el) => zooms.push(el));
    document.querySelectorAll(".technology-visual, .about-visual").forEach((el) => { el.classList.add("coat"); coats.push(el); });
  }

  const render = () => {
    const vh = window.innerHeight;
    const k = mobile.matches ? 0.5 : 1;

    if (bar) {
      const max = document.documentElement.scrollHeight - vh;
      bar.style.transform = "scaleX(" + (max > 0 ? clamp(window.scrollY / max) : 0).toFixed(4) + ")";
    }

    parallax.forEach((img) => {
      const box = img.parentElement.getBoundingClientRect();
      if (box.bottom < -50 || box.top > vh + 50) return;
      const t = (vh - box.top) / (vh + box.height);
      img.style.setProperty("--py", ((t - 0.5) * 2 * 0.08 * box.height * k).toFixed(1) + "px");
    });

    zooms.forEach((el) => {
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < -50 || box.top > vh + 50) return;
      const p = clamp((vh - box.top) / (vh * 0.9));
      el.style.setProperty("--zoom", (1 + 0.12 * k * (1 - smooth(p))).toFixed(4));
    });

    coats.forEach((el) => {
      const box = el.getBoundingClientRect();
      if (box.bottom < -50 || box.top > vh + 50) return;
      el.style.setProperty("--coat", smooth((vh * 0.92 - box.top) / (vh * 0.62)).toFixed(4));
    });
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; render(); });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  render();
})();
