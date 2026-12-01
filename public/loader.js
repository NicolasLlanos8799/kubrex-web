/* KUBREX loader: poliurea spray painting the wordmark.
   The wordmark PNG is used as an exact mask, so the logo is never redrawn. */
(() => {
  'use strict';

  const container = document.getElementById('loader');
  if (!container) return;

  const CONFIG = {
    logoSrc: '/assets/wordmark.png',
    logoAspect: 580 / 170,
    bgColor: '#080d15',
    coatColor: '#f3f6fa',
    guideOpacity: 0.07,

    mobileBreakpoint: 768,
    mobileWidthRatio: 0.76,
    desktopWidthRatio: 0.72,
    maxLogoWidth: 1100,

    totalMainDuration: 5.0,
    passStartTime: 0.15,
    passEndTime: 3.95,
    solidifyStartTime: 3.85,
    solidifyDuration: 0.75,
    firstSheenTime: 4.15,
    sheenDuration: 0.85,
    sheenInterval: 2.5,

    maxDpr: 2,
    splatsPerSecond: 13000,
    mistPerSecond: 680,
    ambientHazeRate: 45
  };

  const canvas = document.createElement('canvas');
  canvas.className = 'loader-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d', { alpha: false });

  const paintCanvas = document.createElement('canvas');
  const paintCtx = paintCanvas.getContext('2d');
  const compCanvas = document.createElement('canvas');
  const compCtx = compCanvas.getContext('2d');

  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 128;
  grainCanvas.height = 128;
  let grainPattern = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const logoImg = new Image();
  logoImg.src = CONFIG.logoSrc;

  const state = {
    loaded: false,
    width: 0,
    height: 0,
    dpr: 1,
    logoBox: { x: 0, y: 0, w: 0, h: 0 },
    nozzleOrigin: { x: 0, y: 0 },
    elapsed: 0,
    lastTimestamp: 0,
    readyDispatched: false,
    finished: false,
    splatAcc: 0,
    mistAcc: 0,
    hazeAcc: 0,
    mistParticles: [],
    oversprayParticles: [],
    ambientParticles: [],
    sheens: [],
    nextSheenAt: CONFIG.firstSheenTime
  };

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);

  function gaussianRandom() {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  /* Orange-peel micro texture of cured polyurea */
  function buildOrangePeelPattern() {
    const gCtx = grainCanvas.getContext('2d');
    const size = grainCanvas.width;
    const imgData = gCtx.createImageData(size, size);
    const data = imgData.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const wave =
          Math.sin(x * 0.45) * Math.cos(y * 0.45) * 0.5 +
          Math.sin((x + y) * 0.85) * 0.3 +
          (Math.random() - 0.5) * 0.6;

        if (wave > 0.12) {
          data[idx] = 255; data[idx + 1] = 255; data[idx + 2] = 255;
          data[idx + 3] = Math.min(28, Math.floor((wave - 0.12) * 32));
        } else if (wave < -0.12) {
          data[idx] = 16; data[idx + 1] = 26; data[idx + 2] = 42;
          data[idx + 3] = Math.min(34, Math.floor((-wave - 0.12) * 38));
        } else {
          data[idx + 3] = 0;
        }
      }
    }
    gCtx.putImageData(imgData, 0, 0);
    grainPattern = compCtx.createPattern(grainCanvas, 'repeat');
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.maxDpr);

    state.width = w;
    state.height = h;
    state.dpr = dpr;

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = w < CONFIG.mobileBreakpoint;
    const ratio = isMobile ? CONFIG.mobileWidthRatio : CONFIG.desktopWidthRatio;
    const targetW = Math.min(w * ratio, CONFIG.maxLogoWidth);
    const targetH = targetW / CONFIG.logoAspect;

    state.logoBox = { x: (w - targetW) * 0.5, y: (h - targetH) * 0.5, w: targetW, h: targetH };

    /* the nozzle sits off-screen, to the right and slightly above */
    state.nozzleOrigin = {
      x: w + Math.max(90, w * 0.14),
      y: state.logoBox.y - Math.max(70, h * 0.14)
    };

    /* keep the paint already applied if a resize happens mid-animation */
    const prevPaint = document.createElement('canvas');
    if (paintCanvas.width > 0 && paintCanvas.height > 0) {
      prevPaint.width = paintCanvas.width;
      prevPaint.height = paintCanvas.height;
      prevPaint.getContext('2d').drawImage(paintCanvas, 0, 0);
    }

    const pW = Math.max(1, Math.round(targetW * dpr));
    const pH = Math.max(1, Math.round(targetH * dpr));

    paintCanvas.width = pW;
    paintCanvas.height = pH;
    paintCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (prevPaint.width > 0) paintCtx.drawImage(prevPaint, 0, 0, targetW, targetH);

    compCanvas.width = pW;
    compCanvas.height = pH;
    compCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (grainPattern) grainPattern = compCtx.createPattern(grainCanvas, 'repeat');

    if (prefersReducedMotion && state.loaded) renderStaticFinal();
  }

  /* Three passes: left→right (top), right→left (middle), left→right (bottom) + hand tremor */
  function getSprayTarget(time) {
    const box = state.logoBox;
    const marginX = box.w * 0.04;
    const leftX = box.x - marginX;
    const rightX = box.x + box.w + marginX;
    const yRows = [box.y + box.h * 0.22, box.y + box.h * 0.5, box.y + box.h * 0.78];

    const span = CONFIG.passEndTime - CONFIG.passStartTime;
    const raw = clamp((time - CONFIG.passStartTime) / span, 0, 1);
    const scaled = raw * 3;
    const passIndex = Math.min(2, Math.floor(scaled));
    const localT = scaled - passIndex;
    const eased = easeInOutCubic(localT);

    const baseX = passIndex % 2 === 0 ? lerp(leftX, rightX, eased) : lerp(rightX, leftX, eased);

    let baseY = yRows[passIndex];
    if (passIndex < 2 && localT > 0.84) {
      baseY = lerp(yRows[passIndex], yRows[passIndex + 1], easeInOutCubic((localT - 0.84) / 0.16));
    }

    const tremorX = Math.sin(time * 23.5) * 1.4 + Math.cos(time * 41.2) * 0.7;
    const tremorY = Math.cos(time * 19.8) * 1.8 + Math.sin(time * 37.6) * 0.9;

    let flow = 1;
    if (time < CONFIG.passStartTime) flow = 0;
    else if (time < CONFIG.passStartTime + 0.18) flow = (time - CONFIG.passStartTime) / 0.18;
    else if (time > CONFIG.passEndTime - 0.15) flow = clamp((CONFIG.passEndTime - time) / 0.15, 0, 1);

    return { x: baseX + tremorX, y: baseY + tremorY, flow, passIndex };
  }

  function emitParticles(dt, target) {
    const box = state.logoBox;
    const nozzle = state.nozzleOrigin;

    /* faint workshop haze, always on */
    state.hazeAcc += CONFIG.ambientHazeRate * dt;
    while (state.hazeAcc >= 1) {
      state.hazeAcc -= 1;
      if (state.ambientParticles.length < 75) {
        state.ambientParticles.push({
          x: Math.random() * state.width,
          y: Math.random() * state.height,
          vx: -8 - Math.random() * 14,
          vy: -3 + Math.random() * 6,
          r: 0.7 + Math.random() * 1.3,
          alpha: 0.03 + Math.random() * 0.06,
          life: 0,
          maxLife: 1.8 + Math.random() * 2.2
        });
      }
    }

    if (target.flow <= 0.01) return;

    const fanRadiusX = Math.max(18, box.h * 0.24);
    const fanRadiusY = Math.max(22, box.h * 0.29);

    /* droplets accumulated on the logo layer */
    state.splatAcc += CONFIG.splatsPerSecond * target.flow * dt;
    const maxSplatsThisFrame = 380;
    let splatsSpawned = 0;
    paintCtx.fillStyle = CONFIG.coatColor;

    while (state.splatAcc >= 1 && splatsSpawned < maxSplatsThisFrame) {
      state.splatAcc -= 1;
      splatsSpawned++;

      const gx = gaussianRandom() * fanRadiusX * 0.46;
      const gy = gaussianRandom() * fanRadiusY * 0.46;
      const worldX = target.x + gx;
      const worldY = target.y + gy;
      const localX = worldX - box.x;
      const localY = worldY - box.y;

      if (localX >= -4 && localX <= box.w + 4 && localY >= -4 && localY <= box.h + 4) {
        const distNorm = Math.min(1, Math.hypot(gx / fanRadiusX, gy / fanRadiusY));
        const size = 1.6 + Math.random() * 2.2 * (1 - distNorm * 0.35);
        const alpha = (0.4 + Math.random() * 0.5) * (1 - distNorm * 0.4);
        paintCtx.globalAlpha = alpha;
        paintCtx.beginPath();
        paintCtx.arc(localX, localY, size * 0.5, 0, Math.PI * 2);
        paintCtx.fill();
      } else if (state.oversprayParticles.length < 180 && Math.random() < 0.35) {
        state.oversprayParticles.push({
          x: worldX,
          y: worldY,
          vx: (worldX - nozzle.x) * 0.08 + (Math.random() - 0.5) * 28,
          vy: (worldY - nozzle.y) * 0.08 + (Math.random() - 0.5) * 28,
          r: 1.2 + Math.random() * 2.2,
          alpha: 0.14 + Math.random() * 0.14,
          life: 0,
          maxLife: 0.32 + Math.random() * 0.28
        });
      }
    }
    paintCtx.globalAlpha = 1;

    /* mist cone in flight, from the hidden nozzle to the impact point */
    state.mistAcc += CONFIG.mistPerSecond * target.flow * dt;
    const maxMistThisFrame = 45;
    let mistSpawned = 0;

    const dx = target.x - nozzle.x;
    const dy = target.y - nozzle.y;
    const dist = Math.hypot(dx, dy) || 1;
    const dirX = dx / dist;
    const dirY = dy / dist;
    const perpX = -dirY;
    const perpY = dirX;

    while (state.mistAcc >= 1 && mistSpawned < maxMistThisFrame) {
      state.mistAcc -= 1;
      mistSpawned++;
      if (state.mistParticles.length >= 260) break;

      const startProgress = Math.random() * 0.35;
      const spreadAtStart = lerp(3, fanRadiusY * 0.85, startProgress);
      const lateralOffset = gaussianRandom() * spreadAtStart * 0.42;

      const px = nozzle.x + dx * startProgress + perpX * lateralOffset;
      const py = nozzle.y + dy * startProgress + perpY * lateralOffset;

      const speed = dist * (2.6 + Math.random() * 1.1);
      const coneSpread = (lateralOffset / Math.max(1, spreadAtStart)) * 0.14;
      const vx = (dirX + perpX * coneSpread) * speed;
      const vy = (dirY + perpY * coneSpread) * speed;
      const travelTime = (dist * (1 - startProgress)) / speed;

      state.mistParticles.push({
        x: px, y: py, vx, vy,
        length: 4 + Math.random() * 11,
        thickness: 0.55 + Math.random() * 0.85,
        alpha: 0.08 + Math.random() * 0.22,
        life: 0,
        maxLife: travelTime * (0.95 + Math.random() * 0.15)
      });
    }
  }

  function dispatchReady() {
    if (state.readyDispatched) return;
    state.readyDispatched = true;
    window.kubrexLoaderDone = true;
    window.dispatchEvent(new CustomEvent('kubrex-loader-ready'));
  }

  function updateSimulation(dt) {
    state.elapsed += dt;

    if (state.elapsed >= CONFIG.totalMainDuration) dispatchReady();

    if (state.elapsed >= state.nextSheenAt) {
      state.sheens.push({
        progress: 0,
        duration: CONFIG.sheenDuration,
        intensity: state.sheens.length === 0 ? 0.48 : 0.34
      });
      state.nextSheenAt = state.elapsed + CONFIG.sheenInterval;
    }

    for (let i = state.sheens.length - 1; i >= 0; i--) {
      const s = state.sheens[i];
      s.progress += dt / s.duration;
      if (s.progress >= 1) state.sheens.splice(i, 1);
    }

    const target = getSprayTarget(state.elapsed);
    if (state.elapsed <= CONFIG.passEndTime + 0.05) {
      emitParticles(dt, target);
    } else {
      emitParticles(dt, { x: 0, y: 0, flow: 0, passIndex: 2 });
    }

    for (let i = state.mistParticles.length - 1; i >= 0; i--) {
      const p = state.mistParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) { state.mistParticles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = state.oversprayParticles.length - 1; i >= 0; i--) {
      const p = state.oversprayParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) { state.oversprayParticles.splice(i, 1); continue; }
      p.vx *= Math.pow(0.08, dt);
      p.vy *= Math.pow(0.08, dt);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = state.ambientParticles.length - 1; i >= 0; i--) {
      const p = state.ambientParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) { state.ambientParticles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    return target;
  }

  function render(target) {
    const w = state.width;
    const h = state.height;
    const box = state.logoBox;

    ctx.fillStyle = CONFIG.bgColor;
    ctx.fillRect(0, 0, w, h);

    const bgGlow = ctx.createRadialGradient(
      w * 0.52, h * 0.48, box.h * 0.1,
      w * 0.5, h * 0.5, Math.max(box.w * 0.85, 320)
    );
    bgGlow.addColorStop(0, 'rgba(34, 58, 92, 0.14)');
    bgGlow.addColorStop(1, 'rgba(8, 13, 21, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < state.ambientParticles.length; i++) {
      const p = state.ambientParticles[i];
      const fade = Math.sin((p.life / p.maxLife) * Math.PI);
      ctx.fillStyle = `rgba(185, 208, 235, ${p.alpha * fade})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.globalAlpha = CONFIG.guideOpacity;
    ctx.drawImage(logoImg, box.x, box.y, box.w, box.h);
    ctx.restore();

    compCtx.save();
    compCtx.globalCompositeOperation = 'source-over';
    compCtx.clearRect(0, 0, box.w, box.h);
    compCtx.drawImage(paintCanvas, 0, 0, box.w, box.h);

    const solidT = clamp((state.elapsed - CONFIG.solidifyStartTime) / CONFIG.solidifyDuration, 0, 1);
    if (solidT > 0) {
      compCtx.globalAlpha = easeInOutCubic(solidT);
      compCtx.fillStyle = CONFIG.coatColor;
      compCtx.fillRect(0, 0, box.w, box.h);
      compCtx.globalAlpha = 1;
    }

    if (grainPattern && solidT > 0.15) {
      compCtx.save();
      compCtx.globalAlpha = clamp((solidT - 0.15) / 0.85, 0, 1) * 0.85;
      compCtx.fillStyle = grainPattern;
      compCtx.fillRect(0, 0, box.w, box.h);
      compCtx.restore();
    }

    for (let i = 0; i < state.sheens.length; i++) {
      const s = state.sheens[i];
      const p = easeInOutCubic(s.progress);
      const bandWidth = box.w * 0.24;
      const centerX = lerp(-bandWidth * 1.4, box.w + bandWidth * 1.4, p);

      compCtx.save();
      const grad = compCtx.createLinearGradient(centerX - bandWidth, 0, centerX + bandWidth * 0.65, box.h);
      const alpha = s.intensity * Math.sin(p * Math.PI);
      grad.addColorStop(0.0, 'rgba(140, 200, 255, 0)');
      grad.addColorStop(0.38, `rgba(155, 210, 255, ${alpha * 0.55})`);
      grad.addColorStop(0.5, `rgba(225, 244, 255, ${alpha})`);
      grad.addColorStop(0.62, `rgba(145, 202, 255, ${alpha * 0.55})`);
      grad.addColorStop(1.0, 'rgba(140, 200, 255, 0)');
      compCtx.fillStyle = grad;
      compCtx.fillRect(0, 0, box.w, box.h);
      compCtx.restore();
    }

    /* strict mask: everything is clipped to the exact shape of wordmark.png */
    compCtx.globalCompositeOperation = 'destination-in';
    compCtx.drawImage(logoImg, 0, 0, box.w, box.h);
    compCtx.restore();

    ctx.drawImage(compCanvas, box.x, box.y, box.w, box.h);

    for (let i = 0; i < state.oversprayParticles.length; i++) {
      const p = state.oversprayParticles[i];
      const t = p.life / p.maxLife;
      ctx.fillStyle = `rgba(226, 236, 248, ${p.alpha * (1 - easeOutQuad(t))})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (1 + t * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }

    if (target && target.flow > 0.01) {
      const glowRadius = Math.max(28, box.h * 0.34);
      const impactGlow = ctx.createRadialGradient(target.x, target.y, 1, target.x, target.y, glowRadius);
      const gAlpha = 0.2 * target.flow;
      impactGlow.addColorStop(0, `rgba(215, 236, 255, ${gAlpha})`);
      impactGlow.addColorStop(0.45, `rgba(140, 190, 245, ${gAlpha * 0.42})`);
      impactGlow.addColorStop(1, 'rgba(140, 190, 245, 0)');
      ctx.fillStyle = impactGlow;
      ctx.beginPath();
      ctx.arc(target.x, target.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < state.mistParticles.length; i++) {
      const p = state.mistParticles[i];
      const fade = Math.sin(clamp(p.life / p.maxLife, 0, 1) * Math.PI);
      const speed = Math.hypot(p.vx, p.vy) || 1;
      const nx = p.vx / speed;
      const ny = p.vy / speed;
      ctx.strokeStyle = `rgba(228, 240, 252, ${p.alpha * fade})`;
      ctx.lineWidth = p.thickness;
      ctx.beginPath();
      ctx.moveTo(p.x - nx * p.length * 0.5, p.y - ny * p.length * 0.5);
      ctx.lineTo(p.x + nx * p.length * 0.5, p.y + ny * p.length * 0.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* prefers-reduced-motion: show the finished coating, no animation */
  function renderStaticFinal() {
    const box = state.logoBox;

    ctx.fillStyle = CONFIG.bgColor;
    ctx.fillRect(0, 0, state.width, state.height);

    compCtx.save();
    compCtx.globalCompositeOperation = 'source-over';
    compCtx.clearRect(0, 0, box.w, box.h);
    compCtx.fillStyle = CONFIG.coatColor;
    compCtx.fillRect(0, 0, box.w, box.h);
    if (grainPattern) {
      compCtx.globalAlpha = 0.85;
      compCtx.fillStyle = grainPattern;
      compCtx.fillRect(0, 0, box.w, box.h);
      compCtx.globalAlpha = 1;
    }
    compCtx.globalCompositeOperation = 'destination-in';
    compCtx.drawImage(logoImg, 0, 0, box.w, box.h);
    compCtx.restore();

    ctx.drawImage(compCanvas, box.x, box.y, box.w, box.h);
  }

  function loop(timestamp) {
    /* stop when the page removes the loader */
    if (state.finished || !container.isConnected) return;

    if (!state.lastTimestamp) state.lastTimestamp = timestamp;
    const dt = Math.min((timestamp - state.lastTimestamp) / 1000, 0.05);
    state.lastTimestamp = timestamp;

    render(updateSimulation(dt));
    requestAnimationFrame(loop);
  }

  buildOrangePeelPattern();
  resize();
  window.addEventListener('resize', resize, { passive: true });

  logoImg.onload = () => {
    state.loaded = true;
    if (logoImg.naturalWidth && logoImg.naturalHeight) {
      CONFIG.logoAspect = logoImg.naturalWidth / logoImg.naturalHeight;
      resize();
    }
    container.classList.add('is-canvas');   /* hides the static placeholder */

    if (prefersReducedMotion) {
      renderStaticFinal();
      dispatchReady();
    } else {
      requestAnimationFrame(loop);
    }
  };

  /* never block the site if the asset is missing */
  logoImg.onerror = dispatchReady;
})();
