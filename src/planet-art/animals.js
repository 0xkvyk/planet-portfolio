import { N, T, Buf } from './engine.js'

// every animal faces right, is drawn bottom-aligned, and uses only palette colours
function otter() {
  const b = new Buf(34, 18)
  b.poly([[0, 15], [10, 10], [12, 14], [3, 17]], N.earth); b.poly([[0, 15], [10, 10], [10, 11], [1, 15]], N.wSh)
  b.ell(16, 11, 9, 4.2, N.earth); b.ell(17, 13, 7, 2.4, N.skin)
  b.rect(11, 14, 2, 4, N.wSh); b.rect(20, 14, 2, 4, N.wSh); b.rect(14, 15, 2, 3, N.earth); b.rect(23, 15, 2, 3, N.earth)
  b.ell(26, 7, 5, 4, N.earth); b.ell(29, 9, 3, 2.2, N.skin); b.set(31, 8, N.space); b.set(27, 5, N.star); b.set(28, 5, N.space)
  b.rect(24, 2, 2, 2, N.earth); b.rect(27, 2, 2, 2, N.wSh)
  b.set(30, 11, N.star); b.set(32, 11, N.star)
  return b
}
function eagle() {
  const b = new Buf(44, 30)
  b.poly([[22, 12], [4, 2], [0, 8], [6, 12], [3, 16], [12, 16], [10, 20], [20, 17]], N.wSh)
  b.poly([[22, 12], [4, 2], [8, 6], [14, 6]], N.earth)
  b.poly([[22, 12], [40, 3], [43, 9], [37, 13], [41, 17], [32, 17], [34, 21], [24, 17]], N.wSh)
  b.poly([[22, 12], [40, 3], [36, 7], [30, 7]], N.earth)
  for (let i = 0; i < 5; i++) { b.set(3 + i * 3, 14 + (i % 2) * 2, N.sil); b.set(40 - i * 3, 15 + (i % 2) * 2, N.sil) }
  b.ell(22, 17, 5, 7, N.earth); b.ell(22, 19, 3, 5, N.skin)
  b.poly([[19, 24], [25, 24], [27, 30], [17, 30]], N.core)
  b.ell(22, 9, 3.5, 3.2, N.core); b.poly([[24, 8], [29, 10], [25, 12]], N.flame); b.set(24, 7, N.space)
  return b
}
function lion() {
  const b = new Buf(40, 28)
  b.line(5, 14, 1, 20, N.dune); b.ell(1, 21, 1.8, 1.8, N.brick)
  b.ell(16, 15, 11, 5.5, N.tent); b.ell(16, 17, 9, 3, N.fire)
  b.rect(8, 18, 3, 10, N.dune); b.rect(13, 19, 3, 9, N.tent); b.rect(21, 19, 3, 9, N.dune); b.rect(26, 18, 3, 10, N.tent)
  b.rect(8, 26, 4, 2, N.brick); b.rect(26, 26, 4, 2, N.brick)
  b.ell(29, 10, 7.5, 7.5, N.brick); b.ell(29, 10, 5, 5, N.wSh)
  b.ell(31, 11, 4.5, 4.2, N.tent); b.ell(34, 13, 2.6, 2, N.fire); b.set(35, 12, N.space); b.set(32, 8, N.space); b.set(31, 8, N.core)
  b.rect(28, 3, 3, 2, N.dune)
  return b
}
function whale() {
  const b = new Buf(58, 28)
  b.poly([[0, 6], [10, 14], [10, 18], [0, 22], [3, 14]], N.oD)
  b.ell(30, 17, 24, 8.5, N.oD); b.ell(34, 21, 19, 4.5, N.oL); b.ell(30, 13, 20, 4, N.oM)
  for (let i = 0; i < 7; i++) b.line(24 + i * 4, 20, 25 + i * 4, 24, N.oD)
  b.set(47, 14, N.star); b.set(46, 14, N.space); b.poly([[20, 22], [28, 22], [24, 27]], N.oM)
  b.set(37, 8, N.oL); b.set(36, 5, N.cloud); b.set(38, 4, N.cloud); b.set(37, 2, N.star); b.set(35, 3, N.cloud)
  return b
}
function dragon() {
  const b = new Buf(52, 38)
  b.poly([[0, 30], [10, 26], [18, 26], [10, 29]], N.brick)
  b.poly([[16, 22], [6, 2], [12, 8], [18, 2], [22, 9], [28, 3], [28, 18]], N.dune); b.poly([[16, 22], [6, 2], [12, 8], [16, 14]], N.tent)
  b.line(6, 2, 16, 22, N.wSh); b.line(18, 2, 20, 18, N.wSh); b.line(28, 3, 24, 18, N.wSh)
  b.ell(26, 24, 11, 5.5, N.brick); b.ell(26, 27, 9, 2.8, N.fire)
  b.rect(19, 27, 3, 10, N.wSh); b.rect(31, 27, 3, 10, N.wSh)
  b.poly([[33, 21], [40, 11], [44, 12], [38, 24]], N.brick)
  b.ell(43, 11, 5, 3.4, N.brick); b.poly([[46, 10], [51, 12], [46, 14]], N.dune); b.set(44, 9, N.flame); b.poly([[40, 8], [38, 3], [43, 7]], N.fire)
  b.set(51, 13, N.flame); b.set(50, 15, N.fire)
  return b
}
function fox() {
  const b = new Buf(36, 22)
  b.poly([[0, 8], [10, 12], [12, 18], [2, 17]], N.tent); b.poly([[0, 8], [4, 10], [2, 14]], N.core)
  b.ell(16, 13, 9, 4, N.tent); b.ell(17, 15, 7, 2, N.core)
  b.rect(10, 16, 2, 6, N.wSh); b.rect(14, 17, 2, 5, N.earth); b.rect(21, 17, 2, 5, N.wSh); b.rect(25, 16, 2, 6, N.earth)
  b.ell(27, 9, 5, 3.6, N.tent); b.poly([[30, 8], [36, 11], [30, 13]], N.tent); b.set(35, 11, N.space); b.set(30, 7, N.space)
  b.poly([[24, 6], [24, 0], [28, 5]], N.tent); b.poly([[28, 5], [30, 0], [31, 6]], N.brick)
  return b
}
function fish() {
  const b = new Buf(14, 8)
  b.ell(6, 4, 5, 2.6, N.oL); b.poly([[10, 4], [14, 0], [14, 8]], N.oL); b.set(3, 3, N.space); b.ell(6, 5, 3, 1, N.star)
  return b
}
function swimmer() {
  const b = new Buf(26, 12)
  b.ell(9, 7, 7, 2.6, N.tent); b.rect(0, 8, 4, 2, N.earth); b.rect(1, 6, 3, 2, N.earth)
  b.ell(19, 6, 3, 3, N.skin); b.rect(16, 3, 6, 2, N.brick)
  b.rect(12, 4, 7, 2, N.skin); b.rect(20, 8, 4, 2, N.skin)
  return b
}
export { otter, eagle, lion, whale, dragon, fox, fish, swimmer }
