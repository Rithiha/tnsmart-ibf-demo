/* ============================================================
   map.js — interactive Tamil Nadu / Chennai map for the IBF desk
   Boundaries come from tn_map.js (lon/lat × 10000).
   ============================================================ */
'use strict';

IBF.Map = (function () {
  const GREY = '#d9e1ea';

  function feats(level, district) {
    const M = window.TN_MAP;
    if (!M) return [];
    if (level === 'state') return M.d.map((d) => ({ kind: 'd', code: d.c, name: d.n, ta: d.ta, g: d.g, dc: d.c }));
    return M.t.filter((x) => x.dc === district).map((x, i) => ({ kind: 't', code: x.dc + '|' + i, label: x.c, name: x.n, ta: x.ta, g: x.g, dc: x.dc }));
  }

  function centroid(ring) {
    let a = 0, cx = 0, cy = 0;
    for (let i = 0; i < ring.length - 2; i += 2) {
      const x0 = ring[i], y0 = ring[i + 1], x1 = ring[i + 2], y1 = ring[i + 3];
      const f = x0 * y1 - x1 * y0;
      a += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
    }
    if (!a) return [ring[0], ring[1], 0];
    return [cx / (3 * a), cy / (3 * a), Math.abs(a / 2)];
  }

  function colorFor(alert) {
    return (IBF.ALERTS[alert] && IBF.ALERTS[alert].color) || GREY;
  }

  function render(el, opts) {
    if (!el) return;
    const M = window.TN_MAP;
    if (!M) {
      el.innerHTML = '<div class="map-missing">Map boundaries did not load. Keep <b>tn_map.js</b> next to index.html.</div>';
      return;
    }
    const level = opts.level || 'state';
    const district = opts.district || '';
    const list = feats(level, district);
    const selected = opts.selected || '';
    const info = opts.info || (() => ({ alert: 'Green', text: '' }));

    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    list.forEach((f) => f.g.forEach((p) => {
      for (let i = 0; i < p.length; i += 2) {
        if (p[i] < x0) x0 = p[i];
        if (p[i] > x1) x1 = p[i];
        if (p[i + 1] < y0) y0 = p[i + 1];
        if (p[i + 1] > y1) y1 = p[i + 1];
      }
    }));
    const kx = Math.cos(((y0 + y1) / 2 / 1e4) * Math.PI / 180);
    const W = 640, maxH = level === 'state' ? 560 : 520, pad = 16;
    const sc = Math.min(
      (W - 2 * pad) / Math.max(1, (x1 - x0) * kx),
      (maxH - 2 * pad) / Math.max(1, (y1 - y0))
    );
    const usedW = (x1 - x0) * kx * sc;
    const ox = (W - usedW) / 2;
    const H = Math.round((y1 - y0) * sc + 2 * pad);
    const X = (x) => ((x - x0) * kx * sc + ox);
    const Y = (y) => ((y1 - y) * sc + pad);

    let paths = '';
    let labels = '';
    list.forEach((f) => {
      const inf = info(f) || { alert: 'Green', text: f.name };
      const d = f.g.map((p) => {
        let s = '';
        for (let i = 0; i < p.length; i += 2) s += (i ? 'L' : 'M') + X(p[i]).toFixed(1) + ' ' + Y(p[i + 1]).toFixed(1);
        return s + 'Z';
      }).join('');
      const on = selected && selected === f.code;
      const fill = inf.color || colorFor(inf.alert);
      const pick = opts.pick ? ' pick' : '';
      const hit = opts.pick ? '' : ` data-map="${f.kind}" data-code="${f.code}" data-dc="${f.dc}" tabindex="0" role="button"`;
      paths += `<path class="mpath${on ? ' on' : ''}${pick}"${hit} d="${d}" fill="${fill}" aria-label="${f.name}"><title>${f.name} — ${inf.text || inf.alert}</title></path>`;
      const big = f.g.map(centroid).sort((a, b) => b[2] - a[2])[0];
      const lx = X(big[0]).toFixed(1), ly = Y(big[1]).toFixed(1);
      if (level === 'state') {
        labels += `<text class="mlab" x="${lx}" y="${ly}">${f.code}</text>`;
      } else {
        labels += `<text class="mlab zone" x="${lx}" y="${ly}">${on ? f.name : (f.label || f.code)}</text>`;
      }
    });

    const toXY = (lat, lon) => [X(lon * 1e4), Y(lat * 1e4)];
    let overlay = '';
    if (opts.polygon && opts.polygon.length) {
      const pts = opts.polygon.map((p) => toXY(+p[0], +p[1]));
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + (opts.polygon.length > 2 ? 'Z' : '');
      overlay += `<path class="ufpoly" d="${d}"></path>`;
      pts.forEach((p) => { overlay += `<circle class="ufpolydot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4"></circle>`; });
    }
    if (opts.marker && isFinite(+opts.marker[0]) && isFinite(+opts.marker[1])) {
      const p = toXY(+opts.marker[0], +opts.marker[1]);
      overlay += `<circle class="ufpin" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7"></circle>`;
    }

    el._ibfProj = { x0, y0, x1, y1, kx, sc, ox, pad, W, H };
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="ibfmap" role="img" aria-label="${level === 'state' ? 'Tamil Nadu district impact map' : 'Taluk and zone impact map'}">${paths}${labels}${overlay}</svg>`;
  }

  function fromClient(el, clientX, clientY) {
    const svg = el && el.querySelector('svg');
    const p = el && el._ibfProj;
    if (!svg || !p || !svg.getScreenCTM()) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const sp = pt.matrixTransform(svg.getScreenCTM().inverse());
    const lon = (((sp.x - p.ox) / (p.kx * p.sc)) + p.x0) / 1e4;
    const lat = (p.y1 - ((sp.y - p.pad) / p.sc)) / 1e4;
    if (!isFinite(lat) || !isFinite(lon)) return null;
    return { lat, lon };
  }

  return { render, fromClient, colorFor, GREY };
})();
