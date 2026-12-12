import { N, T, Buf, rng, hash } from './engine.js'

function asc(rows, map) { const b = new Buf(rows[0].length, rows.length); rows.forEach((r, y) => [...r].forEach((ch, x) => { if (map[ch] !== undefined) b.set(x, y, map[ch]) })); return b }
function tent() {
  const b = new Buf(34, 40)
  b.line(17, 8, 17, 0, N.skin); b.poly([[17, 0], [27, 3], [17, 6]], N.tent)
  b.poly([[2, 39], [17, 10], [32, 39]], N.tent)
  b.poly([[17, 10], [32, 39], [17, 39]], N.brick)
  b.poly([[11, 39], [17, 22], [23, 39]], N.wSh)
  b.poly([[13, 39], [17, 27], [21, 39]], N.fire)
  b.poly([[15, 39], [17, 32], [19, 39]], N.flame)
  b.line(17, 10, 2, 39, N.fire); b.line(17, 10, 17, 22, N.dune)
  for (let i = 0; i < 7; i++) b.set(8 + i * 3, 30 + (i % 2) * 2, N.dune)
  return b
}
function fire() {
  const b = new Buf(16, 16)
  b.poly([[3, 15], [13, 15], [11, 13], [5, 13]], N.earth); b.line(2, 14, 7, 12, N.wSh); b.line(14, 14, 9, 12, N.wSh)
  b.poly([[5, 13], [8, 1], [11, 13]], N.fire); b.poly([[6, 13], [8, 5], [10, 13]], N.flame); b.poly([[7, 13], [8, 9], [9, 13]], N.core)
  b.set(4, 6, N.flame); b.set(12, 4, N.fire); b.set(10, 1, N.flame); b.set(3, 9, N.fire)
  return b
}
function sign() {
  const b = new Buf(22, 30)
  b.rect(10, 6, 2, 24, N.wSh)
  b.poly([[1, 4], [16, 4], [20, 8], [16, 12], [1, 12]], N.skin); b.rect(1, 12, 15, 1, N.dune)
  b.poly([[3, 14], [19, 14], [19, 21], [3, 21], [0, 17]], N.skin); b.rect(3, 21, 16, 1, N.dune)
  for (let x = 3; x < 13; x += 2) { b.set(x, 7, N.earth); b.set(x + 1, 17, N.earth) }
  return b
}
function crates() {
  const b = new Buf(26, 18)
  b.rect(0, 6, 12, 12, N.earth); b.rect(0, 6, 12, 1, N.dune); b.line(0, 6, 11, 17, N.wSh)
  b.rect(13, 10, 12, 8, N.brick); b.rect(13, 10, 12, 1, N.tent); b.line(13, 10, 24, 17, N.earth)
  b.rect(4, 0, 8, 6, N.wSh); b.rect(4, 0, 8, 1, N.dune)
  return b
}
function house() {
  const b = new Buf(50, 56)
  b.chim = 1; b.rect(34, 2, 6, 16, N.sil)
  b.rect(4, 22, 42, 34, N.rock); b.rect(26, 22, 20, 34, N.sil)
  b.poly([[0, 24], [25, 2], [50, 24]], N.brick); b.poly([[25, 2], [50, 24], [25, 24]], N.wSh)
  b.line(0, 24, 25, 2, N.dune)
  b.rect(10, 32, 12, 12, N.wSh); b.rect(11, 33, 10, 10, N.fire); b.rect(13, 35, 6, 6, N.flame); b.rect(15, 37, 2, 2, N.core); b.rect(15, 33, 2, 10, N.wSh); b.rect(11, 37, 10, 1, N.wSh)
  b.rect(30, 38, 10, 18, N.earth); b.rect(31, 39, 8, 17, N.wSh); b.set(37, 48, N.flame)
  b.rect(8, 20, 34, 2, N.rockL)
  for (let x = 6; x < 46; x += 4) b.set(x, 57 - 3, N.rockL)
  return b
}
function building(w, h, seed) {
  const b = new Buf(w, h), r = rng(seed)
  b.rect(0, 0, w, h, N.sil); b.rect(w - 3, 0, 3, h, N.shadow); b.rect(0, 0, w, 1, N.rock)
  if (seed % 3 === 0) { b.rect(Math.floor(w / 2) - 1, -0, 2, 2, N.rock) }
  for (let y = 5; y < h - 6; y += 7) for (let x = 4; x < w - 6; x += 6) { const lit = r() > 0.5; b.rect(x, y, 3, 4, lit ? (r() > 0.6 ? N.flame : N.fire) : N.band) }
  b.rect(Math.floor(w / 2) - 2, h - 5, 4, 5, N.wSh)
  return b
}
function peak(h, seed) {
  const w = Math.floor(h * 1.1) | 1, b = new Buf(w + 12, h + 22), x0 = 6, r = rng(seed)
  const tip = [x0 + (w >> 1), 22]
  b.poly([[x0, h + 21], tip, [x0 + w, h + 21]], N.rock)
  b.poly([tip, [x0 + w, h + 21], [x0 + (w >> 1) + 2, h + 21]], N.sil)
  const sn = Math.floor(h * 0.38)
  for (let y = 22; y < 22 + sn; y++) { const half = ((y - 22) / h) * (w / 2); for (let x = Math.ceil(tip[0] - half); x <= tip[0] + half; x++) { const edge = y - 22 > sn - 4 && r() < 0.55; if (!edge) b.set(x, y, x > tip[0] + 1 ? N.cloud : N.star) } }
  for (let i = 0; i < h; i += 3) b.set(x0 + 3 + ((i * 7) % (w - 6)), 30 + (i % (h - 8)), N.rockL)
  b.line(tip[0], 22, tip[0], 8, N.skin); b.poly([[tip[0], 8], [tip[0] + 11, 12], [tip[0], 16]], N.tent)
  return b
}
function pine(h) {
  const w = Math.floor(h * 0.6) | 1, b = new Buf(w + 2, h + 4)
  b.rect((w >> 1), h, 2, 4, N.wSh)
  for (let i = 0; i < 3; i++) { const top = Math.floor(i * h * 0.28), bot = Math.floor(top + h * 0.42), hw = Math.floor((w / 2) * (0.5 + i * 0.25)); b.poly([[1 + (w >> 1), top], [1 + (w >> 1) + hw, bot], [1 + (w >> 1) - hw, bot]], N.pD); b.poly([[1 + (w >> 1), top], [1 + (w >> 1) + hw, bot], [1 + (w >> 1), bot]], N.pL) }
  return b
}
function boat() {
  const b = new Buf(70, 56)
  b.poly([[2, 40], [68, 40], [58, 55], [12, 55]], N.earth); b.poly([[2, 40], [68, 40], [66, 44], [4, 44]], N.dune)
  for (let x = 8; x < 62; x += 6) b.line(x, 45, x - 2, 54, N.wSh)
  b.rect(8, 28, 16, 12, N.skin); b.rect(8, 28, 16, 1, N.fire); b.line(8, 28, 23, 39, N.dune); b.rect(26, 32, 14, 8, N.tent); b.rect(26, 32, 14, 1, N.fire); b.line(26, 32, 39, 39, N.brick); b.rect(14, 18, 12, 10, N.earth); b.rect(14, 18, 12, 1, N.dune); b.rect(42, 34, 10, 6, N.dune)
  b.rect(55, 2, 2, 38, N.wSh); b.poly([[57, 6], [57, 34], [69, 34]], N.cloud); b.poly([[57, 6], [57, 34], [61, 34]], N.rockL)
  b.poly([[55, 2], [47, 6], [55, 10]], N.tent)
  b.rect(30, 22, 2, 10, N.wSh); b.rect(30, 22, 6, 2, N.fire)
  return b
}
function acacia(h, seed) {
  const w = h * 2 | 0, b = new Buf(w, h + 4), r = rng(seed)
  b.poly([[w / 2 - 2, h + 3], [w / 2 + 2, h + 3], [w / 2 + 1, h * 0.42], [w / 2 - 1, h * 0.42]], N.sil)
  b.line(w / 2, h * 0.5, w * 0.3, h * 0.28, N.sil); b.line(w / 2, h * 0.5, w * 0.72, h * 0.22, N.sil)
  const cy = [h * 0.22, h * 0.14, h * 0.2], cx = [w * 0.26, w * 0.5, w * 0.76], rx = [w * 0.24, w * 0.3, w * 0.22]
  for (let i = 0; i < 3; i++) { b.ell(cx[i], cy[i], rx[i], h * 0.09, N.sil); for (let k = 0; k < 14; k++) b.set(cx[i] - rx[i] + r() * rx[i] * 2, cy[i] - h * 0.09 + r() * h * 0.05, N.T) }
  for (let x = 0; x < w; x++) for (let y = 0; y < h * 0.34; y++) { if (b.get(x, y) === N.sil && b.get(x, y - 1) === T) b.set(x, y, hash(x, y, seed) > 0.5 ? N.rock : N.sil) }
  return b
}
function giraffe() {
  const b = new Buf(34, 44)
  b.ell(20, 27, 9, 4.5, N.sil); b.rect(13, 28, 2, 16, N.sil); b.rect(17, 28, 2, 16, N.sil); b.rect(23, 28, 2, 16, N.sil); b.rect(27, 28, 2, 15, N.sil)
  b.poly([[13, 27], [7, 27], [7, 8], [12, 6]], N.sil); b.poly([[7, 26], [14, 26], [16, 30], [8, 31]], N.sil)
  b.ell(8, 6, 3.5, 2.2, N.sil); b.rect(5, 2, 1, 2, N.sil); b.rect(8, 1, 1, 2, N.sil); b.line(29, 24, 32, 30, N.sil)
  for (let i = 0; i < 6; i++) { const x = 14 + (i % 3) * 4, y = 24 + (i >> 1) * 2; b.set(x, y, N.shadow) }
  for (let y = 6; y < 26; y += 3) b.set(9, y, N.shadow)
  return b
}
function cactus(h) {
  const b = new Buf(15, h)
  b.rect(6, 0, 3, h, N.pD); b.rect(7, 0, 1, h, N.pL)
  b.rect(1, h * 0.35, 5, 3, N.pD); b.rect(1, h * 0.2, 3, h * 0.2, N.pD); b.rect(9, h * 0.5, 5, 3, N.pD); b.rect(11, h * 0.3, 3, h * 0.25, N.pD)
  return b
}
const WALK = ['...h...', '..hhh..', '..sss..', '..sss..', '.jjjjj.', 'sjjjjjs', '.jjjjj.', '.jjjjj.', '..eee..', '..e.e..', '..e.e..', '..e.e..', '.ee.ee.']
function walker() { return asc(WALK, { h: N.brick, s: N.skin, j: N.tent, e: N.earth }) }
export { tent, fire, sign, crates, house, building, peak, pine, boat, acacia, giraffe, cactus, walker, asc }
