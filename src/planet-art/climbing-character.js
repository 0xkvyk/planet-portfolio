import { Buf, N } from './engine.js'

const cache = new Map()

// Each pose describes the position of the hands and boots.
// The torso and head retain their dimensions throughout.
const poses = [
  { left: [4, 7], right: [17, 5], lf: [7, 21], rf: [13, 19] },
  { left: [4, 7], right: [16, 2], lf: [7, 21], rf: [13, 19] },
  { left: [4, 7], right: [17, 3], lf: [7, 21], rf: [14, 16] },
  { left: [5, 9], right: [17, 5], lf: [7, 20], rf: [14, 20] },
  { left: [3, 5], right: [17, 7], lf: [7, 19], rf: [13, 21] },
  { left: [4, 2], right: [17, 7], lf: [7, 19], rf: [13, 21] },
  { left: [3, 3], right: [17, 7], lf: [6, 16], rf: [13, 21] },
  { left: [3, 5], right: [16, 9], lf: [6, 20], rf: [13, 20] },
]

function limb(b, points, shadow, highlight) {
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]

    b.line(x0, y0, x1, y1, shadow)
    b.line(x0 + 1, y0, x1 + 1, y1, highlight)
  }
}

function iceAxe(b, hand, left) {
  const [x, y] = hand
  const direction = left ? -1 : 1

  // Dark shaft with metallic highlight.
  b.line(x, y + 3, x, y - 3, N.wSh)
  b.line(x + 1, y + 2, x + 1, y - 3, N.rockL)

  // Curved steel pick.
  b.line(x - 2, y - 3, x + 2, y - 3, N.cloud)
  b.line(x + 2 * direction, y - 3,
         x + 3 * direction, y - 1, N.star)

  // Small coloured grip.
  b.set(x, y + 2, N.tent)
  b.set(x, y + 1, N.fire)
}

function cramponBoot(b, x, y, direction) {
  b.rect(x - 1, y - 2, 4, 3, N.space)
  b.rect(x - 1, y - 2, 3, 1, N.rockL)

  // Steel crampon teeth.
  b.set(x - 1, y + 1, N.cloud)
  b.set(x + 1, y + 1, N.star)

  b.set(x + direction * 2, y, N.rockL)
}

function climbingPose(frame) {
  const b = new Buf(21, 24)
  const pose = poses[frame % poses.length]

  const pulling = frame % 4 === 3
  const bodyY = pulling ? 1 : 0

  // Far leg, bent knee and planted boot.
  limb(
    b,
    [
      [11, 15 - bodyY],
      [15, 17],
      pose.rf
    ],
    N.sil,
    N.rock
  )

  cramponBoot(b, ...pose.rf, 1)

  // Near leg.
  limb(
    b,
    [
      [8, 15 - bodyY],
      [5, 17],
      pose.lf
    ],
    N.sil,
    N.rockL
  )

  cramponBoot(b, ...pose.lf, -1)

  // Olive jacket with folds and highlights.
  b.poly([
    [7, 8 - bodyY],
    [13, 8 - bodyY],
    [15, 12 - bodyY],
    [13, 16 - bodyY],
    [7, 16 - bodyY],
    [5, 12 - bodyY]
  ], N.pD)

  b.rect(8, 9 - bodyY, 5, 6, N.pL)
  b.rect(7, 14 - bodyY, 7, 2, N.wSh)

  // Climbing harness.
  b.line(7, 15 - bodyY, 13, 15 - bodyY, N.tent)
  b.line(8, 15 - bodyY, 10, 18 - bodyY, N.earth)
  b.line(12, 15 - bodyY, 10, 18 - bodyY, N.earth)

  // Carabiner.
  b.set(10, 16 - bodyY, N.star)
  b.set(11, 16 - bodyY, N.rockL)

  // Existing backpack, viewed from behind.
  b.ell(10, 12 - bodyY, 4, 4, N.earth)
  b.ell(10, 11 - bodyY, 3, 3, N.skin)
  b.rect(8, 11 - bodyY, 4, 3, N.wSh)

  // Coiled climbing rope on the backpack.
  b.ell(10, 12 - bodyY, 3, 2, N.tent)
  b.ell(10, 12 - bodyY, 2, 1, N.wSh)
  b.set(9, 11 - bodyY, N.flame)
  b.set(11, 13 - bodyY, N.fire)

  // Left arm follows the left handhold.
  limb(
    b,
    [
      [7, 9 - bodyY],
      [4, 10 - bodyY],
      pose.left
    ],
    N.pD,
    N.pL
  )

  // Right arm follows the right handhold.
  limb(
    b,
    [
      [13, 9 - bodyY],
      [16, 10 - bodyY],
      pose.right
    ],
    N.pD,
    N.pL
  )

  // Gloves.
  b.rect(pose.left[0], pose.left[1], 2, 2, N.earth)
  b.rect(pose.right[0], pose.right[1], 2, 2, N.earth)

  iceAxe(b, pose.left, true)
  iceAxe(b, pose.right, false)

  // Compact head with layered brown hair.
  b.ell(10, 5 - bodyY, 4, 4, N.wSh)
  b.ell(10, 4 - bodyY, 3.5, 3, N.earth)

  b.line(8, 2 - bodyY, 11, 2 - bodyY, N.skin)

  // Ears and jacket collar.
  b.set(6, 5 - bodyY, N.skin)
  b.set(13, 5 - bodyY, N.skin)
  b.rect(8, 7 - bodyY, 5, 2, N.pD)

  return b
}

function descendingPose(frame) {
  const b = new Buf(21, 24)

  const step = frame % 4
  const leftY = [20, 18, 20, 22][step]
  const rightY = [20, 22, 20, 18][step]

  // Bent legs brace against the mountain.
  limb(b, [[9, 14], [5, 17], [5, leftY]],
       N.sil, N.rockL)

  limb(b, [[12, 14], [16, 17], [16, rightY]],
       N.sil, N.rock)

  cramponBoot(b, 5, leftY, -1)
  cramponBoot(b, 16, rightY, 1)

  // Jacket and harness.
  b.ell(10, 12, 5, 5, N.pD)
  b.ell(10, 11, 4, 4, N.pL)

  b.rect(6, 14, 9, 2, N.wSh)
  b.line(7, 15, 13, 15, N.tent)

  // Backpack.
  b.ell(8, 11, 3, 4, N.earth)
  b.rect(7, 10, 3, 4, N.skin)

  // Hands holding the descent rope.
  limb(b, [[7, 9], [4, 7], [9, 4]],
       N.pD, N.pL)

  limb(b, [[13, 9], [16, 11], [12, 14]],
       N.pD, N.pL)

  b.rect(9, 4, 2, 2, N.earth)
  b.rect(12, 14, 2, 2, N.earth)

  // Rope passing through the harness.
  b.line(10, 0, 10, 5, N.tent)
  b.line(10, 5, 12, 14, N.fire)
  b.line(12, 14, 12, 23, N.tent)
  b.set(12, 14, N.star)

  // Head.
  b.ell(10, 5, 4, 4, N.wSh)
  b.ell(10, 4, 3.5, 3, N.earth)
  b.line(8, 2, 11, 2, N.skin)
  b.set(13, 5, N.skin)

  return b
}

export function climbingCharacter(frame, descending = false) {
  const phase = Math.floor(frame) % (descending ? 4 : 8)
  const key = `${descending}:${phase}`

  if (cache.has(key)) return cache.get(key)

  const sprite = descending
    ? descendingPose(phase)
    : climbingPose(phase)

  cache.set(key, sprite)

  return sprite
}
