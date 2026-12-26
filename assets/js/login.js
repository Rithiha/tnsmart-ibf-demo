/* Animated Tamil Nadu backdrop for the sign-in screens. Visual only.
   Layers: graticule · rain · district reveal (ripple from Chennai) · taluk lines · alert shading ·
   sea labels · radar sweep · cyclone spiral with forecast track · pulse rings · hover tooltip. */
'use strict';

window.LoginFx = (function () {
  const LAT0 = 10.82, LON0 = 78.3, KX = Math.cos(11 * Math.PI / 180);
  const EAST = 80.35, WEST = 76.23, NORTH = 13.57, SOUTH = 8.07;
  const CHN = [80.27, 13.08];
  const COAST = [79.84, 10.9];          /* a point on the delta coast, used to place the cyclone */
  const ALERT = { Red: [200, 30, 30], Orange: [217, 119, 6], Yellow: [201, 162, 39] };
  const LEVEL_NAME = { Red: 'Red · Take action', Orange: 'Orange · Be prepared', Yellow: 'Yellow · Be aware' };
  const SEAS = [
    { t: 'BAY OF BENGAL', lon: 80.95, lat: 12.35, rot: -Math.PI / 2 },
    { t: 'ARABIAN SEA', lon: 76.05, lat: 8.55, rot: 0 },
    { t: 'GULF OF MANNAR', lon: 78.75, lat: 8.35, rot: 0 },
    { t: 'PALK STRAIT', lon: 79.75, lat: 9.7, rot: -0.5, small: true },
  ];

  let cv, ctx, W = 0, H = 0, dpr = 1, raf = 0, still = false, running = false;
  let t0 = 0, introDone = false;
  let P = null, districts = [], taluks = [], talukCount = {}, hover = null, tip = null;
  let ox = 0, oy = 0, tx = 0, ty = 0;
  let drops = [], tlayer = null;

  function levelOf(c) {
    if (c === 'CHN' || c === 'CGL' || c === 'TLR') return 'Red';
    const I = window.IBF || {};
    if (I.COAST && I.COAST[c]) return 'Orange';
    if (I.DELTA && I.DELTA[c]) return 'Orange';
    if (c === 'VEL' || c === 'RPT' || c === 'TVM' || c === 'VPM' || c === 'KAL' || c === 'PDK' || c === 'ARI') return 'Yellow';
    return '';
  }

  const toRings = (g) => g.map((r) => {
    const o = [];
    for (let i = 0; i < r.length; i += 2) o.push([r[i] / 1e4, r[i + 1] / 1e4]);
    return o;
  });

  function prepare() {
    const M = window.TN_MAP;
    if (!M || districts.length) return;
    districts = M.d.map((d) => {
      const rings = toRings(d.g);
      let sx = 0, sy = 0, n = 0, per = 0;
      rings.forEach((ring) => ring.forEach((p, i) => {
        sx += p[0]; sy += p[1]; n++;
        if (i) per += Math.hypot((p[0] - ring[i - 1][0]) * KX, p[1] - ring[i - 1][1]);
      }));
      const cx = sx / n, cy = sy / n;
      return {
        c: d.c, n: d.n, ta: d.ta, rings, per, lvl: levelOf(d.c),
        dist: Math.hypot((cx - CHN[0]) * KX, cy - CHN[1]),
      };
    });
    taluks = (M.t || []).map((t) => ({ dc: t.dc, rings: toRings(t.g) }));
    talukCount = {};
    taluks.forEach((t) => { talukCount[t.dc] = (talukCount[t.dc] || 0) + 1; });
  }

  function rectOf(sel) {
    const el = document.querySelector(sel);
    return el ? el.getBoundingClientRect() : null;
  }

  function layout() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const card = rectOf('.login-card');
    const brand = rectOf('.login-brand');
    /* use layout boxes, not animated rects, so the intro slide does not skew the fit */
    const top = document.querySelector('.lg-top');
    const foot = document.querySelector('.lg-foot');
    const bandTop = (top ? top.offsetHeight : 0) + 18;
    const footTop = foot ? foot.offsetTop - window.scrollY : H;
    const bandBot = (footTop > bandTop + 200 && footTop < H ? footTop : H) - 18;
    const stacked = W < 980 || !card || !brand;
    P = null;
    if (stacked) {
      const s = Math.min((W - 24) / ((EAST - WEST) * KX), (H - 140) / (NORTH - SOUTH));
      P = { s, cx: W / 2, cy: H * 0.46, dim: 0.42, scrim: 0 };
    } else {
      const h = Math.max(260, bandBot - bandTop);
      const s = Math.min(h / (NORTH - SOUTH + 0.2), (card.left - 60) / ((EAST - WEST) * KX + 1.5));
      const eastX = card.left - Math.max(110, s * 0.95);
      P = {
        s,
        cx: eastX - (EAST - LON0) * KX * s,
        cy: (bandTop + bandBot) / 2 + (NORTH + SOUTH - 2 * LAT0) / 2 * s,
        dim: 0, scrim: brand.right + 40,
      };
    }
    /* cyclone sits in the open sea between the delta coast and the card */
    const coast = rawXY(COAST[0], COAST[1]);
    const limit = stacked ? W : card.left;
    const gap = limit - coast[0];
    P.cyR = Math.max(0, Math.min(P.s * 0.85, gap / 2 - 16));
    P.cyc = [coast[0] + gap / 2 + 2, coast[1] + P.s * 0.25];

    drops = [];
    const count = still ? 0 : Math.round(Math.min(120, W * H / 13000));
    for (let i = 0; i < count; i++) drops.push(newDrop(true));
    buildTalukLayer();
  }

  function buildTalukLayer() {
    if (!taluks.length) { tlayer = null; return; }
    tlayer = document.createElement('canvas');
    tlayer.width = cv.width; tlayer.height = cv.height;
    const c = tlayer.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.strokeStyle = 'rgba(190, 215, 235, .22)';
    c.lineWidth = 0.6;
    c.lineJoin = 'round';
    c.beginPath();
    taluks.forEach((t) => t.rings.forEach((ring) => {
      ring.forEach((pt, i) => {
        const p = rawXY(pt[0], pt[1]);
        if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]);
      });
      c.closePath();
    }));
    c.stroke();
  }

  function newDrop(anywhere) {
    return {
      x: Math.random() * (W + 200) - 100,
      y: anywhere ? Math.random() * H : -20 - Math.random() * 60,
      v: 260 + Math.random() * 260,
      l: 10 + Math.random() * 16,
      a: 0.05 + Math.random() * 0.12,
    };
  }

  function rawXY(lon, lat) {
    return [P.cx + (lon - LON0) * KX * P.s, P.cy - (lat - LAT0) * P.s];
  }
  function xy(lon, lat) {
    const p = rawXY(lon, lat);
    return [p[0] + ox, p[1] + oy];
  }

  function path(rings) {
    ctx.beginPath();
    rings.forEach((ring) => {
      ring.forEach((pt, i) => {
        const p = xy(pt[0], pt[1]);
        if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
      });
      ctx.closePath();
    });
  }

  function hitDistrict(x, y) {
    for (let i = districts.length - 1; i >= 0; i--) {
      path(districts[i].rings);
      if (ctx.isPointInPath(x * dpr, y * dpr)) return districts[i];
    }
    return null;
  }

  const ease = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);

  function background() {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#06111f');
    g.addColorStop(0.5, '#0a2240');
    g.addColorStop(1, '#0c3346');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const c = xy(78.6, 10.9);
    const glow = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], P.s * 4.2);
    glow.addColorStop(0, 'rgba(40, 110, 170, .30)');
    glow.addColorStop(1, 'rgba(40, 110, 170, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
  }

  function graticule(k) {
    ctx.save();
    ctx.globalAlpha = 0.55 * k;
    ctx.strokeStyle = 'rgba(150, 200, 225, .09)';
    ctx.fillStyle = 'rgba(170, 210, 230, .4)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 6]);
    ctx.font = '10px ui-monospace, Menlo, Consolas, monospace';
    for (let lon = 72; lon <= 90; lon++) {
      const a = xy(lon, 4), b = xy(lon, 17);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (lon >= 76 && lon <= 81) ctx.fillText(lon + '°E', xy(lon, SOUTH)[0] + 3, xy(lon, SOUTH - 0.3)[1]);
    }
    for (let lat = 5; lat <= 16; lat++) {
      const a = xy(70, lat), b = xy(92, lat);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (lat >= 8 && lat <= 13) ctx.fillText(lat + '°N', xy(77.0, lat)[0], a[1] - 3);
    }
    ctx.restore();
  }

  function rain(dt) {
    ctx.save();
    ctx.lineWidth = 1;
    drops.forEach((d) => {
      d.y += d.v * dt; d.x += d.v * 0.28 * dt;
      if (d.y > H + 20) Object.assign(d, newDrop(false));
      ctx.strokeStyle = `rgba(190, 225, 240, ${d.a})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - d.l * 0.28, d.y - d.l);
      ctx.stroke();
    });
    ctx.restore();
  }

  function seas(k) {
    if (k <= 0) return;
    ctx.save();
    ctx.globalAlpha = k;
    ctx.fillStyle = 'rgba(160, 190, 220, .42)';
    SEAS.forEach((s) => {
      const p = xy(s.lon, s.lat);
      ctx.save();
      ctx.translate(p[0], p[1]);
      ctx.rotate(s.rot);
      ctx.font = `italic 700 ${s.small ? 10 : Math.max(11, Math.min(15, P.s * 0.11))}px "Segoe UI", "Noto Sans", Arial, sans-serif`;
      ctx.textAlign = 'center';
      if (ctx.letterSpacing !== undefined) ctx.letterSpacing = s.small ? '2px' : '4px';
      ctx.fillText(s.t, 0, 0);
      ctx.restore();
    });
    ctx.restore();
  }

  function map(t) {
    districts.forEach((d) => {
      const k = ease((t - 0.25 - d.dist * 0.16) / 0.9);
      if (k <= 0) return;
      path(d.rings);
      const on = hover && hover.c === d.c;
      const lv = d.lvl ? ALERT[d.lvl] : null;
      let fill;
      if (on) fill = 'rgba(240, 197, 106, .38)';
      else if (lv) {
        const beat = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.1 - d.dist * 1.4);
        fill = `rgba(${lv[0]}, ${lv[1]}, ${lv[2]}, ${(0.22 + beat * 0.14) * k})`;
      } else fill = `rgba(60, 110, 170, ${0.22 * k})`;
      ctx.fillStyle = fill;
      ctx.fill();
      if (on) return;              /* hovered outline is drawn last, on top */
      const len = d.per * P.s;
      if (k < 1) ctx.setLineDash([len * k, len]);
      ctx.strokeStyle = `rgba(215, 232, 245, ${0.3 + 0.45 * k})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);
    });
    if (tlayer) {
      const k = ease((t - 1.3) / 1.0);
      if (k > 0) {
        ctx.save();
        ctx.globalAlpha *= k;
        ctx.drawImage(tlayer, ox, oy, W, H);
        ctx.restore();
      }
    }
    if (hover) {
      path(hover.rings);
      ctx.save();
      ctx.shadowColor = 'rgba(240, 197, 106, .9)';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = '#f0c56a';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
    }
  }

  function scrim() {
    if (!P.scrim) return;
    const g = ctx.createLinearGradient(0, 0, P.scrim, 0);
    g.addColorStop(0, 'rgba(6, 17, 31, .78)');
    g.addColorStop(0.7, 'rgba(6, 17, 31, .5)');
    g.addColorStop(1, 'rgba(6, 17, 31, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, P.scrim, H);
  }

  function radar(t, k) {
    if (k <= 0) return;
    const c = xy(CHN[0], CHN[1]);
    const R = P.s * 1.9;
    ctx.save();
    ctx.globalAlpha = k;
    ctx.strokeStyle = 'rgba(120, 210, 220, .14)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    [0.33, 0.66, 1].forEach((f) => { ctx.beginPath(); ctx.arc(c[0], c[1], R * f, 0, Math.PI * 2); ctx.stroke(); });
    ctx.setLineDash([]);
    if (!still) {
      const a = (t * 0.9) % (Math.PI * 2);
      if (ctx.createConicGradient) {
        const g = ctx.createConicGradient(a - 0.9, c[0], c[1]);
        g.addColorStop(0, 'rgba(90, 220, 210, 0)');
        g.addColorStop(0.14, 'rgba(90, 220, 210, .18)');
        g.addColorStop(0.1433, 'rgba(90, 220, 210, 0)');
        g.addColorStop(1, 'rgba(90, 220, 210, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], R, a - 0.9, a); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(120, 235, 225, .5)';
      ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R); ctx.stroke();
    }
    ctx.restore();
  }

  function cyclone(t, k) {
    if (k <= 0) return;
    const c = [P.cyc[0] + ox, P.cyc[1] + oy];
    const ch = xy(CHN[0], CHN[1]);
    const R = P.cyR;
    ctx.save();
    ctx.globalAlpha = k;

    /* forecast track, dashed, curving toward the Chennai coast */
    ctx.setLineDash([6, 7]);
    ctx.lineDashOffset = still ? 0 : -t * 18;
    ctx.strokeStyle = 'rgba(240, 197, 106, .75)';
    ctx.lineWidth = 1.5;
    const end = [ch[0] + 8, ch[1] + 6];
    const mid = [Math.max(c[0], end[0]) + P.s * 0.25, (c[1] + end[1]) / 2];
    ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo(mid[0], mid[1], end[0], end[1]); ctx.stroke();
    ctx.setLineDash([]);
    [0.4, 0.75].forEach((f) => {
      const x = (1 - f) * (1 - f) * c[0] + 2 * (1 - f) * f * mid[0] + f * f * end[0];
      const y = (1 - f) * (1 - f) * c[1] + 2 * (1 - f) * f * mid[1] + f * f * end[1];
      ctx.fillStyle = 'rgba(240, 197, 106, .95)';
      ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(240, 220, 170, .85)';
      ctx.font = '10px ui-monospace, Menlo, Consolas, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(f < 0.5 ? '+24 h' : '+48 h', x - 7, y + 3);
    });
    ctx.textAlign = 'left';

    if (R >= 26) {
      const spin = still ? 0 : -t * 0.7;
      for (let arm = 0; arm < 3; arm++) {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const f = i / 60;
          const ang = spin + arm * (Math.PI * 2 / 3) + f * Math.PI * 2.1;
          const r = R * (0.12 + f * 0.88);
          const x = c[0] + Math.cos(ang) * r, y = c[1] + Math.sin(ang) * r;
          if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.strokeStyle = 'rgba(220, 238, 248, .26)';
        ctx.lineWidth = Math.max(3, R * 0.08);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(240, 250, 255, .5)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      const eye = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * 0.35);
      eye.addColorStop(0, 'rgba(255,255,255,.55)');
      eye.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = eye;
      ctx.beginPath(); ctx.arc(c[0], c[1], R * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#081a2e';
      ctx.beginPath(); ctx.arc(c[0], c[1], 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(225, 238, 248, .88)';
      ctx.font = '600 11px "Segoe UI", "Noto Sans", Arial, sans-serif';
      ctx.fillText('Depression', c[0], c[1] + R + 15);
      ctx.fillStyle = 'rgba(190, 210, 225, .65)';
      ctx.font = '10px ui-monospace, Menlo, Consolas, monospace';
      ctx.fillText('demo track', c[0], c[1] + R + 28);
    }
    ctx.restore();
  }

  function chennai(t, k) {
    if (k <= 0) return;
    const c = xy(CHN[0], CHN[1]);
    ctx.save();
    ctx.globalAlpha = k;
    if (!still) {
      for (let i = 0; i < 3; i++) {
        const f = ((t * 0.55) + i / 3) % 1;
        ctx.beginPath();
        ctx.arc(c[0], c[1], 6 + f * 34, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(240, 197, 106, ${0.75 * (1 - f)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }
    ctx.beginPath(); ctx.arc(c[0], c[1], 9, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(240, 197, 106, .9)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(c[0], c[1], 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#f0c56a'; ctx.fill();
    ctx.textAlign = 'right';
    ctx.shadowColor = 'rgba(4, 12, 24, .9)';
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#fff';
    ctx.font = '700 13px "Segoe UI", "Noto Sans", Arial, sans-serif';
    ctx.fillText('Chennai', c[0] - 14, c[1] - 6);
    ctx.fillStyle = 'rgba(215, 228, 240, .85)';
    ctx.font = '11px "Segoe UI", "Noto Sans", Arial, sans-serif';
    ctx.fillText('State EOC', c[0] - 14, c[1] + 9);
    ctx.restore();
  }

  let last = 0;
  function draw(now) {
    if (!running || !cv) return;
    const t = still ? 6 : (now - t0) / 1000;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    ox += (tx - ox) * 0.06;
    oy += (ty - oy) * 0.06;

    ctx.clearRect(0, 0, W, H);
    background();
    graticule(ease(t / 1.2));
    if (!still) rain(dt);
    ctx.save();
    if (P.dim) ctx.globalAlpha = P.dim;
    map(t);
    seas(ease((t - 1.6) / 1));
    ctx.restore();
    scrim();
    const d = P.dim || 1;
    radar(t, d * ease((t - 1.4) / 0.8));
    cyclone(t, d * ease((t - 1.9) / 1));
    chennai(t, d * ease((t - 0.3) / 0.6));

    if (t > 4) introDone = true;
    if (!still) raf = requestAnimationFrame(draw);
  }

  function onMove(e) {
    const mx = e.clientX, my = e.clientY;
    tx = ((mx / W) - 0.5) * -12;
    ty = ((my / H) - 0.5) * -8;
    hover = hitDistrict(mx, my);
    if (tip) {
      if (hover) {
        tip.hidden = false;
        tip.style.left = Math.min(W - 230, mx + 18) + 'px';
        tip.style.top = Math.min(H - 110, my + 18) + 'px';
        const lv = hover.lvl ? `<em class="lv lv-${hover.lvl.toLowerCase()}">${LEVEL_NAME[hover.lvl]}</em>` : '<em class="lv">No alert</em>';
        const n = talukCount[hover.c] || 0;
        tip.innerHTML = `<b>${hover.n}</b><i class="ta">${hover.ta}</i><span>${n} ${hover.c === 'CHN' ? 'GCC zones' : 'taluks'} · IBF monitored · ${hover.c}</span>${lv}`;
      } else tip.hidden = true;
    }
    cv.style.cursor = hover ? 'crosshair' : 'default';
    if (still) draw(performance.now());
  }

  function onLeave() {
    hover = null; tx = 0; ty = 0;
    if (tip) tip.hidden = true;
  }

  function countUp() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count) || 0;
      if (still || introDone) { el.textContent = end; return; }
      const begin = performance.now();
      const step = (now) => {
        const f = ease((now - begin - 500) / 1400);
        el.textContent = Math.round(end * f);
        if (f < 1 && running) requestAnimationFrame(step); else el.textContent = end;
      };
      requestAnimationFrame(step);
    });
  }

  function start() {
    cv = document.getElementById('lgcv');
    tip = document.getElementById('lgtip');
    if (!cv) return;
    ctx = cv.getContext('2d');
    still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    prepare();
    layout();
    running = true;
    /* keep the intro clock across re-renders so the map does not replay on every click */
    if (!t0) t0 = performance.now();
    last = 0;
    cancelAnimationFrame(raf);
    countUp();
    draw(performance.now());
    if (!introDone) setTimeout(() => { if (running) { layout(); if (still) draw(performance.now()); } }, 1700);
    cv.onmousemove = onMove;
    cv.onmouseleave = onLeave;
    window.onresize = () => { if (running) { layout(); if (still) draw(performance.now()); } };
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    window.onresize = null;
  }

  return { start, stop, get introDone() { return introDone || still; } };
})();
