const PALJ = [{"hex": "#04060b", "role": "space black", "origin": "sampled"}, {"hex": "#070d17", "role": "deep sky", "origin": "sampled"}, {"hex": "#0c1220", "role": "planet shadow", "origin": "sampled"}, {"hex": "#0c203f", "role": "dusk sky", "origin": "sampled"}, {"hex": "#192944", "role": "sky band, far hills", "origin": "sampled"}, {"hex": "#282630", "role": "silhouette body", "origin": "sampled"}, {"hex": "#373845", "role": "rock, cool mid", "origin": "sampled"}, {"hex": "#5a5c70", "role": "rock light", "origin": "extended"}, {"hex": "#8c93ad", "role": "cloud, dim star", "origin": "extended"}, {"hex": "#cfd8ea", "role": "star, snow", "origin": "extended"}, {"hex": "#0f3a5f", "role": "ocean deep", "origin": "extended"}, {"hex": "#1f6a8f", "role": "ocean mid", "origin": "extended"}, {"hex": "#46a3b8", "role": "ocean light, foam shade", "origin": "extended"}, {"hex": "#2a3b2e", "role": "pine dark", "origin": "extended"}, {"hex": "#46603f", "role": "pine light", "origin": "extended"}, {"hex": "#46241d", "role": "warm shadow", "origin": "sampled"}, {"hex": "#512317", "role": "dark earth", "origin": "sampled"}, {"hex": "#732817", "role": "brick, canvas shade", "origin": "sampled"}, {"hex": "#923c06", "role": "desert dune, grass rim", "origin": "sampled"}, {"hex": "#c85d2a", "role": "tent, lit canvas", "origin": "sampled"}, {"hex": "#ea9040", "role": "firelight, window glow", "origin": "sampled"}, {"hex": "#f6c36a", "role": "flame", "origin": "extended"}, {"hex": "#fff0c2", "role": "flame core, hottest light", "origin": "extended"}, {"hex": "#c98a5e", "role": "skin, wood", "origin": "extended"}]
const PAL = PALJ.map((c) => [1, 3, 5].map((i) => parseInt(c.hex.slice(i, i + 2), 16)))
const N = {}; ;['space','sky','shadow','dusk','band','sil','rock','rockL','cloud','star','oD','oM','oL','pD','pL','wSh','earth','brick','dune','tent','fire','flame','core','skin'].forEach((k, i) => (N[k] = i))
const T = 255
const BAYER = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
const bay = (x, y) => (BAYER[y & 3][x & 3] + 0.5) / 16
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
const sm = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x) }
const TAU = Math.PI * 2
const norm = (a) => { a %= TAU; return a < 0 ? a + TAU : a }
const wrap = (a) => { a = norm(a); return a > Math.PI ? a - TAU : a }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function hash(x, y, s) { let h = (x * 374761393 + y * 668265263 + (s || 0) * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; return (((h ^ (h >>> 16)) >>> 0) % 100000) / 100000 }
class Buf {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint8Array(w * h).fill(T) }
  set(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : T }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c) }
  line(x0, y0, x1, y1, c) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (;;) { this.set(x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx } if (e2 <= dx) { e += dx; y0 += sy } } }
  poly(pts, c) { let a = 1e9, b = -1e9; for (const p of pts) { a = Math.min(a, p[1]); b = Math.max(b, p[1]) } for (let y = Math.floor(a); y <= Math.ceil(b); y++) { const yy = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; if ((p[1] <= yy && q[1] > yy) || (q[1] <= yy && p[1] > yy)) xs.push(p[0] + ((yy - p[1]) / (q[1] - p[1])) * (q[0] - p[0])) } xs.sort((u, v) => u - v); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.set(x, y, c) } }
  ell(cx, cy, rx, ry, c) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) this.set(x, y, c) } }
}
function blit(dst, src, X, Y, rot, o) {
  o = o || {}; const fl = o.flip ? -1 : 1, ax = o.ax !== undefined ? o.ax : src.w / 2, ay = o.ay !== undefined ? o.ay : src.h - 1
  const r = Math.ceil(Math.hypot(src.w, src.h)) + 2, cs = Math.cos(rot), sn = Math.sin(rot)
  for (let v = Math.floor(Y - r); v <= Math.ceil(Y + r); v++) for (let u = Math.floor(X - r); u <= Math.ceil(X + r); u++) {
    const dx = u + 0.5 - X, dy = v + 0.5 - Y, a = dx * cs + dy * sn, b = -dx * sn + dy * cs
    const sx = Math.floor(fl * a + ax), sy = Math.floor(b + ay + 0.5)
    if (sx < 0 || sy < 0 || sx >= src.w || sy >= src.h) continue
    const c = src.d[sy * src.w + sx]; if (c !== T) dst.set(u, v, c)
  }
}

export { PAL, N, T, bay, clamp, sm, TAU, norm, wrap, rng, hash, Buf, blit }
