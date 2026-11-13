// Motivo "molecole" dell'insegna: rami che crescono in direzioni libere, legami di lunghezze diverse,
// nodi di misure e toni diversi. Deterministico dal seme: stesso seme, stessa forma.
// w/h: tela; rx/ry: dove nasce il nodo principale (0–1); fuori: quanto un nodo può uscire dalla tela (0 = sempre intero).
export function molecola(seme = 7, nodi = 24, { w: W = 600, h: H = 400, rx = 0.5, ry = 0.5, fuori = 0 } = {}) {
  let s = seme * 2654435761 % 4294967296 || 1;
  const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const taglia = () => { const t = rnd(); return t < 0.16 ? 22 + rnd() * 12 : t < 0.68 ? 11 + rnd() * 8 : 6 + rnd() * 4; };
  const tono = () => { const t = rnd(); return t < 0.45 ? 1 : t < 0.75 ? 0.7 : 0.45; };

  const pts = [{ x: W * (rx - 0.1 + rnd() * 0.2), y: H * (ry - 0.1 + rnd() * 0.2), r: 28 + rnd() * 6, o: 1, a: rnd() * 6.283, p: -1, figli: 0, max: 4 }];
  const legami = [];
  const dSeg = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  };
  const incrocia = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
    return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b);
  };

  for (let t = 0; pts.length < nodi && t < 5000; t++) {
    // Preferisce crescere dalle punte lontane dal centro: la forma si allunga invece di ammassarsi.
    const cand = pts.filter((n) => n.figli < n.max);
    if (!cand.length) break;
    const pesi = cand.map((n) => 1 + Math.hypot(n.x - pts[0].x, n.y - pts[0].y) / 60);
    let k = rnd() * pesi.reduce((a, b) => a + b), g = cand[0];
    for (let i = 0; i < cand.length; i++) if ((k -= pesi[i]) <= 0) { g = cand[i]; break; }

    // Direzione libera attorno a quella del ramo (±65°); lunghezza: tanti legami corti, qualcuno lungo.
    const svolta = g.p < 0 ? rnd() * 6.283 : g.a + (rnd() - 0.5) * 2.3;
    const r = taglia(), l = g.r + r + 6 + rnd() * rnd() * 95;
    const n = { x: g.x + Math.cos(svolta) * l, y: g.y + Math.sin(svolta) * l, r, o: tono(), a: svolta, p: pts.indexOf(g), figli: 0, max: r < 10 ? 0 : r > 21 ? 3 : 2 };
    if (n.x - n.r < -fuori || n.x + n.r > W + fuori || n.y - n.r < -fuori || n.y + n.r > H + fuori) continue;
    if (pts.some((q) => Math.hypot(q.x - n.x, q.y - n.y) < q.r + n.r + 12)) continue;
    if (pts.some((q, i) => i !== n.p && dSeg(q.x, q.y, g.x, g.y, n.x, n.y) < q.r + 8)) continue;
    if (legami.some(([a, b]) => a !== n.p && b !== n.p && incrocia(pts[a], pts[b], g, n))) continue;
    if (legami.some(([a, b]) => dSeg(n.x, n.y, pts[a].x, pts[a].y, pts[b].x, pts[b].y) < n.r + 8)) continue;
    g.figli++;
    pts.push(n);
    legami.push([n.p, pts.length - 1]);
  }
  return { pts, legami, w: W, h: H };
}

// Markup interno dell'SVG. I legami partono e finiscono sul bordo dei cerchi: niente fili sotto i nodi,
// quindi ogni nodo può avere il suo tono senza che si veda la linea in trasparenza.
export function disegna({ pts, legami }) {
  const f = (v) => v.toFixed(1);
  const linee = legami.map(([a, b]) => {
    const A = pts[a], B = pts[b], d = Math.hypot(B.x - A.x, B.y - A.y), ux = (B.x - A.x) / d, uy = (B.y - A.y) / d;
    return `<line x1="${f(A.x + ux * A.r)}" y1="${f(A.y + uy * A.r)}" x2="${f(B.x - ux * B.r)}" y2="${f(B.y - uy * B.r)}" opacity="${Math.min(A.o, B.o)}"/>`;
  });
  const cerchi = pts.map((n) => `<circle cx="${f(n.x)}" cy="${f(n.y)}" r="${f(n.r)}"${n.o < 1 ? ` opacity="${n.o}"` : ''}/>`);
  return linee.join('') + cerchi.join('');
}

// Self-check: node src/data/molecole.js
if (typeof process !== 'undefined' && process.argv[1]?.endsWith('molecole.js')) {
  const a = molecola(3), b = molecola(3);
  console.assert(JSON.stringify(a) === JSON.stringify(b), 'deterministico');
  for (let i = 1; i < a.pts.length; i++) for (let j = 0; j < i; j++)
    console.assert(Math.hypot(a.pts[i].x - a.pts[j].x, a.pts[i].y - a.pts[j].y) >= a.pts[i].r + a.pts[j].r, 'sovrapposti');
  console.assert(a.pts.every((n) => n.x - n.r >= 0 && n.y - n.r >= 0 && n.x + n.r <= a.w && n.y + n.r <= a.h), 'dentro la tela');
  console.log('ok', a.pts.length, 'nodi', disegna(a).length, 'caratteri');
}
