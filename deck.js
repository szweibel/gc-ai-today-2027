// Drawings for the deck. The static ones are built once from data.js. The moving
// one (loop) starts when its slide is shown and stops when the slide is left.
(function () {
  const D = window.DECK_DATA;
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const INK = '#111111', MUTED = '#5c5c5c', LINE = '#d4d4d4', MID = '#888888';

  function el(parent, name, attrs, text) {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    parent.appendChild(n);
    return n;
  }
  function raf(fn) {
    let on = true;
    const t0 = performance.now();
    // A frame's timestamp can be slightly earlier than t0, so the elapsed time is never negative.
    (function f(now) { if (!on) return; fn(Math.max(0, (now - t0) / 1000)); requestAnimationFrame(f); })(t0);
    return () => { on = false; };
  }
  const commas = n => n.toLocaleString('en-US');

  // ---------- slide 15: arXiv submissions by month
  (function buildArxiv() {
    const svg = $('#arxiv-chart');
    if (!svg) return;
    const data = D.arxiv, n = data.length;
    const L = 66, R = 712, T = 16, B = 352, MAX = 45000;
    const x = i => L + (i / (n - 1)) * (R - L), y = v => B - (v / MAX) * (B - T);
    for (let v = 0; v <= 40000; v += 10000) {
      el(svg, 'line', { x1: L, x2: R, y1: y(v), y2: y(v), stroke: v ? LINE : MID, 'stroke-width': 1 });
      el(svg, 'text', { x: L - 10, y: y(v) + 5, 'font-size': 13.5, 'text-anchor': 'end', fill: MUTED }, commas(v));
    }
    data.forEach((d, i) => {
      if (d[0].slice(5) !== '01') return;
      el(svg, 'line', { x1: x(i), x2: x(i), y1: B, y2: B + 6, stroke: MID, 'stroke-width': 1 });
      el(svg, 'text', { x: x(i), y: B + 24, 'font-size': 13.5, 'text-anchor': 'middle', fill: MUTED }, d[0].slice(0, 4));
    });
    el(svg, 'path', { d: data.map((d, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(d[1]).toFixed(1)).join(' '), fill: 'none', stroke: INK, 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
    [['2024-09', 'September 2024', -14, -40], ['2026-09', 'September 2026', -18, -6]].forEach(m => {
      const i = data.findIndex(d => d[0] === m[0]);
      if (i < 0) return;
      const px = x(i), py = y(data[i][1]);
      el(svg, 'circle', { cx: px, cy: py, r: 5.5, fill: INK });
      el(svg, 'text', { x: px + m[2], y: py + m[3], 'font-size': 15, 'font-weight': 700, 'text-anchor': 'end', fill: INK }, commas(data[i][1]));
      el(svg, 'text', { x: px + m[2], y: py + m[3] + 18, 'font-size': 13.5, 'text-anchor': 'end', fill: MUTED }, m[1]);
    });
  })();

  // ---------- slide 12: METR's points by release date, its trend, and the trend extended
  (function buildHorizon() {
    const svg = $('#horizon-chart');
    if (!svg || !D.metr) return;
    const M = D.metr, tr = M.trend;
    const day = s => Date.parse(s + 'T00:00:00Z') / 86400000;
    const X0 = day('2024-01-01'), X1 = day('2027-12-31');
    const top = M.longestTaskMinutes / 60;
    const L = 66, R = 712, T = 18, B = 352, MAX = 225;
    const x = d => L + ((d - X0) / (X1 - X0)) * (R - L), y = h => B - (h / MAX) * (B - T);
    const DOUBLING_DAYS = tr.doublingMonths * 30.4375;
    const trend = d => (tr.fromMinutes / 60) * Math.pow(2, (d - day(tr.from)) / DOUBLING_DAYS);
    // the day the extended trend reaches the longest task
    const dTop = day(tr.to) + DOUBLING_DAYS * Math.log2(M.longestTaskMinutes / tr.toMinutes);

    [[0, ''], [40, 'one working week'], [100, ''], [top, 'five working weeks']].forEach(g => {
      el(svg, 'line', { x1: L, x2: R, y1: y(g[0]), y2: y(g[0]), stroke: g[0] ? LINE : MID, 'stroke-width': 1 });
      el(svg, 'text', { x: L - 10, y: y(g[0]) + 5, 'font-size': 13.5, 'text-anchor': 'end', fill: MUTED }, g[0]);
      if (g[1]) el(svg, 'text', { x: g[0] === top ? L + 8 : R, y: y(g[0]) - 7, 'font-size': 13.5, 'text-anchor': g[0] === top ? 'start' : 'end', fill: MUTED }, g[1]);
    });
    el(svg, 'text', { x: L - 10, y: T - 4, 'font-size': 13.5, 'text-anchor': 'end', fill: MUTED }, 'hours');
    for (let yr = 2024; yr <= 2027; yr++) {
      const d = day(yr + '-01-01');
      el(svg, 'line', { x1: x(d), x2: x(d), y1: B, y2: B + 6, stroke: MID, 'stroke-width': 1 });
      el(svg, 'text', { x: x(d), y: B + 24, 'font-size': 13.5, 'text-anchor': yr === 2024 ? 'start' : 'middle', fill: MUTED }, yr);
    }

    const path = (a, b) => {
      let d = '';
      for (let t = a; t < b; t += 7) d += (d ? 'L' : 'M') + x(t).toFixed(1) + ' ' + y(trend(t)).toFixed(1) + ' ';
      return d + 'L' + x(b).toFixed(1) + ' ' + y(trend(b)).toFixed(1);
    };
    el(svg, 'path', { d: path(day(tr.from), day(tr.to)), fill: 'none', stroke: INK, 'stroke-width': 2.2 });
    el(svg, 'path', { d: path(day(tr.to), dTop), fill: 'none', stroke: INK, 'stroke-width': 2.2, 'stroke-dasharray': '7 6' });

    M.points.forEach(p => el(svg, 'circle', { cx: x(day(p[1])), cy: y(p[2] / 60), r: 4.5, fill: INK, stroke: '#ffffff', 'stroke-width': 1 }));

    // the highest measured point, with METR's own interval
    const best = M.points.reduce((a, b) => (b[2] > a[2] ? b : a));
    const bx = x(day(best[1])), by = y(best[2] / 60);
    const when = new Date(best[1] + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const lx = bx - 26, ly = by - 96;
    el(svg, 'line', { x1: bx, x2: bx, y1: by - 9, y2: ly + 46, stroke: INK, 'stroke-width': 1 });
    el(svg, 'text', { x: lx + 34, y: ly, 'font-size': 15, 'font-weight': 700, 'text-anchor': 'end', fill: INK }, 'About ' + Math.round(best[2] / 60) + ' hours');
    el(svg, 'text', { x: lx + 34, y: ly + 18, 'font-size': 13.5, 'text-anchor': 'end', fill: MUTED }, best[0] + ', ' + when);
    el(svg, 'text', { x: lx + 34, y: ly + 36, 'font-size': 13.5, 'text-anchor': 'end', fill: MUTED },
      'METR gives a range of ' + Math.round(best[3] / 60) + ' to ' + commas(Math.floor(best[4] / 6000) * 100) + ' hours');

    // where the extended trend meets the longest task
    const whenTop = new Date(dTop * 86400000).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    el(svg, 'circle', { cx: x(dTop), cy: y(top), r: 6, fill: '#ffffff', stroke: INK, 'stroke-width': 2 });
    el(svg, 'text', { x: x(dTop) - 26, y: y(top) + 34, 'font-size': 15, 'font-weight': 700, 'text-anchor': 'end', fill: INK }, whenTop);
    el(svg, 'text', { x: x(dTop) - 26, y: y(top) + 52, 'font-size': 13.5, 'text-anchor': 'end', fill: MUTED }, "if METR's trend continues");
    window.HORIZON = { best: best, reachesTop: whenTop };
  })();

  // ---------- moving drawing
  const VIS = {};

  // slide 4: a dot travels request -> runs a tool -> the result
  VIS.loop = () => {
    const dot = $('#loop-dot');
    const legs = [[242, 82, 350, 82], [440, 138, 367, 306], [236, 314, 163, 146]];
    dot.setAttribute('visibility', 'visible');
    const LEG = 1.1, REST = 0.35;
    const stop = raf(t => {
      const u = t % (legs.length * (LEG + REST));
      const k = Math.floor(u / (LEG + REST));
      const p = Math.min(1, (u - k * (LEG + REST)) / LEG);
      const e = p * p * (3 - 2 * p);
      const g = legs[k];
      dot.setAttribute('cx', g[0] + (g[2] - g[0]) * e);
      dot.setAttribute('cy', g[1] + (g[3] - g[1]) * e);
    });
    return () => { stop(); dot.setAttribute('visibility', 'hidden'); };
  };

  // ---------- deck
  Reveal.initialize({
    width: 1280,
    height: 720,
    margin: 0.04,
    hash: true,
    hashOneBasedIndex: true,
    center: false,
    controls: true,
    progress: true,
    slideNumber: 'c/t',
    transition: 'fade',
    plugins: [RevealNotes]
  });

  let stopVis = null;
  function show(slide) {
    if (stopVis) { stopVis(); stopVis = null; }
    const k = slide && slide.dataset.vis;
    if (k && VIS[k]) stopVis = VIS[k]();
  }
  Reveal.on('ready', e => show(e.currentSlide));
  Reveal.on('slidechanged', e => show(e.currentSlide));

  // The step-through on slide 7 forwards arrow and page keys, so the deck keeps
  // advancing after a click inside it.
  window.addEventListener('message', e => {
    const k = e.data && e.data.replayKey;
    if (k === 'ArrowRight' || k === 'PageDown') Reveal.next();
    if (k === 'ArrowLeft' || k === 'PageUp') Reveal.prev();
  });
})();

// Slides 12 to 14: click a chart to fill the screen. A click or any key closes it.
(function () {
  const overlay = document.createElement('div');
  overlay.className = 'chart-zoom';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Enlarged chart. Click or press any key to close.');
  overlay.tabIndex = -1;
  overlay.hidden = true;
  document.body.appendChild(overlay);
  let from = null;

  function open(chart) {
    const copy = chart.cloneNode(true);
    ['id', 'tabindex', 'role'].forEach(a => copy.removeAttribute(a));
    overlay.replaceChildren(copy);
    overlay.hidden = false;
    from = chart;
    overlay.focus();
  }
  function close() {
    overlay.hidden = true;
    overlay.replaceChildren();
    if (from) from.focus({ preventScroll: true });
    from = null;
  }

  document.querySelectorAll('.wall > img, .wall > svg').forEach(chart => {
    chart.setAttribute('tabindex', '0');
    chart.setAttribute('role', 'button');
    chart.addEventListener('click', () => open(chart));
  });
  overlay.addEventListener('click', close);
  // Runs before reveal.js sees the key, so closing a chart never changes the slide.
  window.addEventListener('keydown', e => {
    if (!overlay.hidden) {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key) || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    } else if (e.key === 'Enter' && document.activeElement && document.activeElement.matches('.wall > img, .wall > svg')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      open(document.activeElement);
    }
  }, true);
})();
