/* ---------------------------------------------------------
   CINDERS
   Glowing embers that rise, sway, flicker and cool down.
   Scrolling pushes them along and gives them trails;
   nearer cinders move more than distant ones.
   --------------------------------------------------------- */
(() => {
  // All cinders are drawn behind the page content.
  const canvas = document.querySelector('#star-motion');
  const heroEl = document.querySelector('.hero, .case-hero');   // no cinders on top of the header picture
  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let embers = [];
  let animationFrame;
  let previousFrameTime = 0;

  // Scroll state: measured once per frame and smoothed so the speed never jumps.
  let lastScrollY = window.scrollY;
  let pendingScroll = 0;
  let smoothSpeed = 0;
  let scrollDirection = -1;

  // Ember colours from hottest to coolest.
  const HEAT = [
    [255, 244, 214],
    [255, 196, 110],
    [255, 128, 52],
    [226, 62, 28],
    [150, 30, 18]
  ];
  function heatColor(heat) {
    const t = (1 - heat) * (HEAT.length - 1);
    const i = Math.min(HEAT.length - 2, Math.floor(t));
    const f = t - i;
    const a = HEAT[i];
    const b = HEAT[i + 1];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  }

  // Colours are worked out once for 32 heat levels and reused every frame.
  const HEAT_STEPS = 32;
  const palette = Array.from({ length: HEAT_STEPS }, (_, step) => {
    const [r, g, b] = heatColor(1 - step / (HEAT_STEPS - 1));
    return {
      rgba: `rgba(${r | 0}, ${g | 0}, ${b | 0}, `,
      clear: `rgba(${r | 0}, ${g | 0}, ${b | 0}, 0)`,
      core: `rgb(${Math.min(255, r + 30) | 0}, ${Math.min(255, g + 40) | 0}, ${Math.min(255, b + 40) | 0})`
    };
  });

  // Pre-drawn soft glows (one per heat level) so each frame only copies images.
  const GLOW_STEPS = 12;
  const GLOW_SIZE = 64;
  const glows = Array.from({ length: GLOW_STEPS }, (_, step) => {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = GLOW_SIZE;
    const g = sprite.getContext('2d');
    const [r, gr, b] = heatColor(1 - step / (GLOW_STEPS - 1));
    const gradient = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, `rgba(${r | 0}, ${gr | 0}, ${b | 0}, 0.55)`);
    gradient.addColorStop(0.25, `rgba(${r | 0}, ${gr | 0}, ${b | 0}, 0.18)`);
    gradient.addColorStop(1, `rgba(${r | 0}, ${gr | 0}, ${b | 0}, 0)`);
    g.fillStyle = gradient;
    g.fillRect(0, 0, GLOW_SIZE, GLOW_SIZE);
    return sprite;
  });

  function makeEmber(anywhere) {
    const depth = Math.pow(Math.random(), 1.6) * 0.75 + 0.25;   // mostly distant, a few close
    const life = 7000 + Math.random() * 9000;
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 20 + Math.random() * 60,
      depth,
      size: 0.5 + depth * 1.9,
      life,
      age: anywhere ? Math.random() * life : 0,
      vy: 0,                                                      // current vertical speed (px/ms)
      targetVy: 0,
      nextTurn: 0,
      drift: (Math.random() - 0.5) * 0.01,
      swayAmount: 6 + Math.random() * 22,
      swaySpeed: 0.0004 + Math.random() * 0.0009,
      phase: Math.random() * Math.PI * 2,
      flicker: 0.004 + Math.random() * 0.01,
      bright: Math.random() < 0.05                                // the odd extra-bright spark
    };
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const count = Math.round(Math.min(165, Math.max(75, (width * height) / 9500)));
    embers = Array.from({ length: count }, () => makeEmber(true));
  }

  function drawEmbers(now) {
    animationFrame = undefined;
    if (document.hidden || reducedMotion.matches) {
      previousFrameTime = 0;
      return;
    }

    const frameTime = previousFrameTime ? Math.max(1, now - previousFrameTime) : 16.7;
    const elapsed = Math.min(frameTime, 40);
    previousFrameTime = now;

    // Smoothed scroll speed: builds up over ~0.1s, fades over ~0.18s.
    const instantSpeed = pendingScroll / frameTime;
    pendingScroll = 0;
    const smoothing = instantSpeed > smoothSpeed ? 100 : 180;
    smoothSpeed += (instantSpeed - smoothSpeed) * (1 - Math.exp(-frameTime / smoothing));
    const warp = Math.min(0.9, smoothSpeed * 0.4);

    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = 'lighter';

    for (let i = 0; i < embers.length; i++) {
      let e = embers[i];
      e.age += elapsed;

      // Drift up or down at random: every few seconds pick a new direction and ease into it.
      if (e.age >= e.nextTurn) {
        e.targetVy = (Math.random() * 2 - 1) * 0.022 * (0.4 + e.depth);
        e.nextTurn = e.age + 1800 + Math.random() * 3500;
      }
      e.vy += (e.targetVy - e.vy) * (1 - Math.exp(-elapsed / 900));
      e.y += e.vy * elapsed;
      e.y += scrollDirection * warp * elapsed * 1.6 * e.depth;
      e.x += e.drift * elapsed;
      const sway = Math.sin(now * e.swaySpeed + e.phase) * e.swayAmount * e.depth;

      // Burnt out or off screen: start a new one.
      const offTop = e.y < -260;
      const offBottom = e.y > height + 260;
      if (e.age > e.life || offTop || offBottom || e.x < -40 || e.x > width + 40) {
        e = embers[i] = makeEmber(true);
        e.age = 0;
        if (warp > 0.05) e.y = scrollDirection < 0 ? height + 20 + Math.random() * 60 : -20 - Math.random() * 60;
      }

      // Life: fade in, burn, cool down, fade out.
      const t = e.age / e.life;
      const fade = Math.min(1, t / 0.12) * Math.min(1, (1 - t) / 0.35);
      const heat = Math.max(0, 0.92 - t * 1.05) * (e.bright ? 1 : 0.85);
      const flick = 0.72 + 0.28 * Math.sin(now * e.flicker + e.phase * 3) * Math.sin(now * e.flicker * 2.3 + e.phase);
      const alpha = Math.max(0, fade * flick * (0.38 + e.depth * 0.45));
      if (alpha < 0.01) continue;
      const ctx = context;

      const x = e.x + sway;
      const y = e.y;
      const color = palette[Math.round((1 - heat) * (HEAT_STEPS - 1))];

      // Scroll trail.
      if (warp > 0.02) {
        const length = 230 * warp * e.depth;
        const endY = y - scrollDirection * length;
        const trailAlpha = Math.min(0.7, alpha * (0.5 + warp));
        if (e.depth > 0.5) {
          // Near cinders: trail that fades out behind them.
          const trail = ctx.createLinearGradient(x, endY, x, y);
          trail.addColorStop(0, color.clear);
          trail.addColorStop(1, color.rgba + trailAlpha + ')');
          ctx.strokeStyle = trail;
        } else {
          // Distant cinders: a cheaper flat, faint trail.
          ctx.strokeStyle = color.rgba + (trailAlpha * 0.45) + ')';
        }
        ctx.lineWidth = Math.max(0.8, e.size * 0.9);
        ctx.beginPath();
        ctx.moveTo(x, endY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      // Soft glow.
      const glowSize = e.size * (e.bright ? 12 : 9);
      ctx.globalAlpha = alpha * (e.bright ? 0.8 : 0.6);
      ctx.drawImage(glows[Math.round((1 - heat) * (GLOW_STEPS - 1))], x - glowSize / 2, y - glowSize / 2, glowSize, glowSize);

      // Bright core.
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.fillStyle = color.core;
      const core = Math.max(1, e.size * 0.9);
      ctx.fillRect(x - core / 2, y - core / 2, core, core);
      ctx.globalAlpha = 1;
    }

    // Keep the header picture clear: erase cinders over it, fading back in below its bottom edge.
    if (heroEl) {
      const box = heroEl.getBoundingClientRect();
      if (box.bottom > 0 && box.top < height) {
        const fadeStart = box.top + box.height * 0.7;
        context.globalCompositeOperation = 'destination-out';
        context.fillStyle = '#000';
        context.fillRect(0, box.top, width, fadeStart - box.top);
        const fade = context.createLinearGradient(0, fadeStart, 0, box.bottom);
        fade.addColorStop(0, 'rgba(0, 0, 0, 1)');
        fade.addColorStop(1, 'rgba(0, 0, 0, 0)');
        context.fillStyle = fade;
        context.fillRect(0, fadeStart, width, box.bottom - fadeStart);
      }
    }
    context.globalCompositeOperation = 'source-over';
    animationFrame = window.requestAnimationFrame(drawEmbers);
  }

  // Pause when the tab is hidden or the visitor prefers reduced motion.
  function resumeAnimation() {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    previousFrameTime = 0;
    if (!document.hidden && !reducedMotion.matches) {
      animationFrame = window.requestAnimationFrame(drawEmbers);
    } else {
      context.clearRect(0, 0, width, height);
      smoothSpeed = 0;
      pendingScroll = 0;
    }
  }

  // Collect how far the page scrolled; the speed is worked out per frame above.
  window.addEventListener('scroll', () => {
    const delta = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    if (reducedMotion.matches || Math.abs(delta) < 1) return;
    // Ignore big jumps (menu links, reloads) so they don't cause a burst.
    if (Math.abs(delta) > window.innerHeight * 0.75) return;
    scrollDirection = delta > 0 ? -1 : 1;
    pendingScroll += Math.abs(delta);
  }, { passive: true });

  window.addEventListener('resize', resizeCanvas);
  document.addEventListener('visibilitychange', resumeAnimation);
  reducedMotion.addEventListener('change', resumeAnimation);

  resizeCanvas();
  resumeAnimation();
})();
