/* AUTP hero background — one monospaced character grid.
 *
 * The whole hero is a single text grid: the background is the hero copy
 * itself, flowing as dim paragraph text whose brightness follows a slow wave.
 * The tagline and lead are laid out on the same grid at full brightness.
 * Ripples (pointer movement / clicks) rewrite characters in place as ASCII
 * glyphs, so background and copy react as one surface and never overlap. */
(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('.hero-ascii');
  if (!hero || !canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FRAME_MS = 1000 / 40;
  const GLYPHS = '.:-=+*#%@';
  const RAMP = ' ·:-=+*#%@';
  const SPEED = 340;      // ripple px / s
  const RING = 34;        // ripple ring half-width
  const WIDE_RE = /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/;
  const CJK_TOKEN = /[⺀-꓏豈-﫿︰-﹏＀-｠]/;
  const NO_LINE_START = '，。、；：！？）》」』,.;:!?)';

  // cell kinds
  const K_BG = 0, K_LEAD = 1, K_TAG = 2, K_BLANK = 3, K_CONT = 4;

  const els = {
    heading: hero.querySelector('.hero-heading'),
    tagline: hero.querySelector('.hero-tagline'),
    lead: hero.querySelector('.hero-lead'),
    actions: hero.querySelector('.hero-actions'),
  };

  let W = 0, H = 0, dpr = 1;
  let fontPx = 14, cellW = 8.4, cellH = 22;
  let cols = 0, rows = 0;
  let glyph = [];                 // char per cell
  let kind = new Uint8Array(0);   // cell kind
  let wide = new Uint8Array(0);   // 1 if the glyph spans 2 cells
  let dim = new Float32Array(0);  // background attenuation per cell
  let colors = { fg: [250, 250, 250], muted: [139, 139, 148], accent: [139, 156, 255] };
  let light = false;
  let fontMono = '', fontBold = '';

  const pointer = { x: -9999, y: -9999, active: 0, target: 0, lastX: -9999, lastY: -9999, lastT: 0 };
  const ripples = [];

  let running = false, visible = true, raf = 0, last = 0;
  const t0 = performance.now();

  const isWide = (c) => WIDE_RE.test(c);
  const cw = (c) => (isWide(c) ? 2 : 1);

  function hexToRgb(str, fallback) {
    const m = /^#?([0-9a-f]{6})$/i.exec((str || '').trim());
    if (!m) return fallback;
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function readTheme() {
    const cs = getComputedStyle(document.documentElement);
    colors = {
      fg: hexToRgb(cs.getPropertyValue('--fg'), colors.fg),
      muted: hexToRgb(cs.getPropertyValue('--fg-2'), colors.muted),
      accent: hexToRgb(cs.getPropertyValue('--accent'), colors.accent),
    };
    light = document.documentElement.getAttribute('data-theme') === 'light';
  }

  function rel(el) {
    const hr = hero.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { left: r.left - hr.left, top: r.top - hr.top, right: r.right - hr.left, bottom: r.bottom - hr.top, width: r.width, height: r.height };
  }

  function wrap(text, maxCols) {
    const tokens = text.match(new RegExp(`${CJK_TOKEN.source}|[^\\s\\u2E80-\\uA4CF\\uF900-\\uFAFF\\uFE30-\\uFE4F\\uFF00-\\uFF60]+|\\s+`, 'g')) || [];
    const lines = [];
    let line = [], width = 0;
    const tw = (t) => Array.from(t).reduce((s, c) => s + cw(c), 0);
    for (const tok of tokens) {
      if (/^\s+$/.test(tok)) {
        if (width > 0 && width < maxCols) { line.push(' '); width += 1; }
        continue;
      }
      const w = tw(tok);
      if (width + w > maxCols && width > 0) {
        // keep closing punctuation on the previous line (kinsoku)
        if (NO_LINE_START.includes(tok)) { line.push(tok); width += w; continue; }
        while (line.length && line[line.length - 1] === ' ') { line.pop(); width -= 1; }
        lines.push({ text: line.join(''), width });
        line = []; width = 0;
      }
      line.push(tok); width += w;
    }
    while (line.length && line[line.length - 1] === ' ') { line.pop(); width -= 1; }
    if (line.length) lines.push({ text: line.join(''), width });
    return lines;
  }

  function copyText(el) {
    const sr = el && el.querySelector('.sr-only');
    return ((sr ? sr.textContent : el ? el.textContent : '') || '').replace(/\s+/g, ' ').trim();
  }

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(hero.getBoundingClientRect().width));
    fontPx = W < 640 ? 12 : 14;
    const family = '"JetBrains Mono", "Noto Sans SC", "PingFang SC", ui-monospace, monospace';
    fontMono = `400 ${fontPx}px ${family}`;
    fontBold = `600 ${fontPx}px ${family}`;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.font = fontMono;
    cellW = ctx.measureText('M').width || fontPx * 0.6;
    cellH = Math.round(fontPx * 1.5);

    const tagText = copyText(els.tagline);
    const leadText = copyText(els.lead);

    // ── copy blocks, snapped to the grid ──
    const blocks = [];
    for (const [el, text, k] of [[els.tagline, tagText, K_TAG], [els.lead, leadText, K_LEAD]]) {
      if (!el || !text) continue;
      el.style.height = '';
      const rr = rel(el);
      const maxCols = Math.max(8, Math.floor(rr.width / cellW));
      const lines = wrap(text, maxCols);
      const row0 = Math.ceil(rr.top / cellH);
      const centre = (rr.left + rr.width / 2) / cellW;
      // reserve exactly the rows we draw so the rest of the layout follows
      el.style.height = `${(row0 * cellH - rr.top) + lines.length * cellH}px`;
      blocks.push({ k, row0, lines, centre });
    }

    // ── size the canvas now that the copy has reserved its rows ──
    const hr = hero.getBoundingClientRect();
    W = Math.max(1, Math.round(hr.width));
    H = Math.max(1, Math.round(hr.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / cellW);
    rows = Math.ceil(H / cellH);
    const n = cols * rows;
    glyph = new Array(n).fill('');
    kind = new Uint8Array(n);
    wide = new Uint8Array(n);
    dim = new Float32Array(n).fill(1);

    // ── obstacles in px: copy lines, each heading line box, each button ──
    const hr2 = hero.getBoundingClientRect();
    const toRel = (r, pad = 0) => ({ l: r.left - hr2.left - pad, r: r.right - hr2.left + pad, t: r.top - hr2.top, b: r.bottom - hr2.top });
    const copyRects = [];
    for (const b of blocks) {
      b.lines.forEach((ln, k) => {
        const st = Math.round(b.centre - ln.width / 2);
        copyRects.push({ l: (st - 1) * cellW, r: (st + ln.width + 1) * cellW, t: (b.row0 + k) * cellH, b: (b.row0 + k + 1) * cellH });
      });
    }
    const softRects = [];
    if (els.heading) {
      const range = document.createRange();
      range.selectNodeContents(els.heading);
      for (const r of range.getClientRects()) if (r.width > 1) softRects.push(toRel(r));
    }
    if (els.actions) for (const btn of els.actions.children) softRects.push(toRel(btn.getBoundingClientRect(), 4));

    const distPx = (list, x, y) => {
      let best = Infinity;
      for (const q of list) {
        const dx = Math.max(q.l - x, 0, x - q.r);
        const dy = Math.max(q.t - y, 0, y - q.b);
        const dd = dx * dx + dy * dy;
        if (dd < best) best = dd;
      }
      return Math.sqrt(best);
    };
    const fall = (dist, reach) => {
      if (dist >= reach) return 1;
      const u = dist / reach;
      return 0.03 + 0.97 * u * u * (3 - 2 * u);
    };
    for (let j = 0; j < rows; j++) {
      const y = j * cellH + cellH / 2;
      for (let i = 0; i < cols; i++) {
        const idx = j * cols + i;
        const x = i * cellW + cellW / 2;
        const dc = distPx(copyRects, x, y);
        if (dc === 0) { kind[idx] = kind[idx] === K_CONT ? K_CONT : K_BLANK; continue; }
        dim[idx] = Math.min(fall(dc, 120), fall(distPx(softRects, x, y), 170));
      }
    }

    // ── write the copy into the grid ──
    for (const b of blocks) {
      b.lines.forEach((ln, k) => {
        const j = b.row0 + k;
        if (j < 0 || j >= rows) return;
        let i = Math.round(b.centre - ln.width / 2);
        for (const c of ln.text) {
          const w = cw(c);
          if (i >= 0 && i + w <= cols) {
            const idx = j * cols + i;
            glyph[idx] = c === ' ' ? '' : c;
            kind[idx] = b.k;
            wide[idx] = w === 2 ? 1 : 0;
            if (w === 2) kind[idx + 1] = K_CONT;
          }
          i += w;
        }
      });
    }

    hero.classList.add('ascii-on');
    if (!running) draw(performance.now());
  }

  function addRipple(x, y, amp) {
    ripples.push({ x, y, t: (performance.now() - t0) / 1000, amp });
    if (ripples.length > 14) ripples.shift();
  }

  function draw(now) {
    const t = (now - t0) / 1000;
    pointer.active += (pointer.target - pointer.active) * 0.08;
    for (let i = ripples.length - 1; i >= 0; i--) if (t - ripples[i].t > 3.4) ripples.splice(i, 1);

    ctx.clearRect(0, 0, W, H);
    const groups = new Map();
    const push = (font, col, a, ch, x, y) => {
      const q = Math.round(Math.min(1, a) * 40) / 40;
      if (q <= 0) return;
      const key = `${font === fontBold ? 1 : 0}|${col[0]},${col[1]},${col[2]},${q}`;
      let g = groups.get(key);
      if (!g) { g = { font, style: `rgba(${col[0]},${col[1]},${col[2]},${q})`, items: [] }; groups.set(key, g); }
      g.items.push(ch, x, y);
    };

    const tick = reduceMotion ? 0 : Math.floor(t * 12);
    const halo = 130, halo2 = halo * halo;
    const bgAlpha = light ? 0.36 : 0.32;
    const fgA = light ? 0.95 : 0.94;
    const leadA = light ? 0.78 : 0.66;

    for (let j = 0; j < rows; j++) {
      const yC = j * cellH + cellH / 2;
      const ny = j / rows;
      for (let i = 0; i < cols; i++) {
        const idx = j * cols + i;
        const k = kind[idx];
        if (k === K_CONT) continue;
        const ch = glyph[idx];
        const isCopy = k === K_TAG || k === K_LEAD || k === K_BLANK;
        const span = wide[idx] ? 2 : 1;
        const xC = (i + span / 2) * cellW;
        const y = j * cellH;

        // ripple energy
        let e = 0;
        for (let q = 0; q < ripples.length; q++) {
          const r = ripples[q];
          const age = t - r.t;
          const dx = xC - r.x, dy = yC - r.y;
          const off = (Math.sqrt(dx * dx + dy * dy) - age * SPEED) / RING;
          if (off > -3 && off < 3) e += Math.exp(-off * off) * r.amp * Math.exp(-age * 1.05);
        }

        if (isCopy) {
          if (e > 0.16) {
            // rewrite the copy in place with an ASCII glyph
            const h = ((i * 73856093) ^ (j * 19349663) ^ (tick * 83492791)) >>> 0;
            const level = Math.min(GLYPHS.length - 1, Math.floor(Math.min(1, e) * GLYPHS.length * 0.85 + (h % 3)));
            const a = 0.35 + Math.min(1, e) * 0.65;
            push(fontMono, colors.accent, a, GLYPHS[level], i * cellW + cellW / 2, y);
            if (span === 2) push(fontMono, colors.accent, a * 0.8, GLYPHS[(level + 1 + (h % 2)) % GLYPHS.length], (i + 1.5) * cellW, y);
          } else if (!ch) {
            // word gap: nothing to draw
          } else if (k === K_TAG) {
            push(fontBold, colors.fg, fgA, ch, xC, y);
          } else {
            push(fontMono, colors.muted, leadA, ch, xC, y);
          }
          continue;
        }

        // background: glyph density follows a slow interference wave
        const nx = i / cols;
        let v = Math.sin(nx * 5.2 + t * 0.32 + Math.sin(ny * 3.1 - t * 0.21) * 1.6)
              * Math.cos(ny * 4.3 - t * 0.27 + Math.cos(nx * 2.4 + t * 0.15));
        v = (v + 1) * 0.5;
        v = v * v * 0.46 * (1 - ny * 0.55);
        const fade = dim[idx];

        let energy = e;
        if (pointer.active > 0.01) {
          const dx = xC - pointer.x, dy = yC - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < halo2 * 4) energy += Math.exp(-d2 / halo2) * 0.55 * pointer.active * fade;
        }
        const total = Math.min(1, v + energy);
        const gi = Math.floor(total * (RAMP.length - 1) + 0.0001);
        if (gi <= 0) continue;
        const level = Math.min(1, Math.ceil(total * 7) / 7);
        // fade by opacity (not by dropping glyphs) so there is no visible edge
        if (energy > 0.16) push(fontMono, colors.accent, (0.35 + level * 0.65) * (0.45 + 0.55 * fade), RAMP[gi], xC, y);
        else push(fontMono, colors.fg, bgAlpha * (0.35 + level * 0.9) * fade, RAMP[gi], xC, y);
      }
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    let curFont = '';
    const yPad = (cellH - fontPx) / 2 - 1;
    for (const g of groups.values()) {
      if (g.font !== curFont) { ctx.font = g.font; curFont = g.font; }
      ctx.fillStyle = g.style;
      const it = g.items;
      for (let n = 0; n < it.length; n += 3) ctx.fillText(it[n], it[n + 1], it[n + 2] + yPad);
    }
  }

  function loop(now) {
    raf = 0;
    if (!running) return;
    if (now - last >= FRAME_MS) { last = now; draw(now); }
    raf = requestAnimationFrame(loop);
  }
  function start() {
    if (reduceMotion) { draw(performance.now()); return; }
    if (running || !visible || document.hidden) return;
    running = true;
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  // ── pointer ──
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.target = e.pointerType === 'mouse' ? 1 : 0;
    const now = performance.now();
    const dx = pointer.x - pointer.lastX, dy = pointer.y - pointer.lastY;
    if (now - pointer.lastT > 140 && dx * dx + dy * dy > 60 * 60) {
      addRipple(pointer.x, pointer.y, 0.36);
      pointer.lastX = pointer.x; pointer.lastY = pointer.y; pointer.lastT = now;
    }
    if (reduceMotion) draw(now);
  });
  hero.addEventListener('pointerleave', () => { pointer.target = 0; });
  hero.addEventListener('pointerdown', (e) => {
    const r = hero.getBoundingClientRect();
    addRipple(e.clientX - r.left, e.clientY - r.top, 0.95);
  });

  // ── lifecycle ──
  let layoutQueued = false;
  const queueLayout = () => {
    if (layoutQueued) return;
    layoutQueued = true;
    requestAnimationFrame(() => { layoutQueued = false; layout(); });
  };
  let lastW = 0;
  new ResizeObserver(() => {
    // only width changes need a relayout (height changes come from our own sizing)
    const w = Math.round(hero.getBoundingClientRect().width);
    if (w !== lastW) { lastW = w; queueLayout(); }
  }).observe(hero);
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    visible ? start() : stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  new MutationObserver((muts) => {
    readTheme();
    if (muts.some((m) => m.attributeName === 'lang')) queueLayout();
    else if (!running) draw(performance.now());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'lang'] });

  readTheme();
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
    lastW = Math.round(hero.getBoundingClientRect().width);
    layout();
    start();
  });
})();
