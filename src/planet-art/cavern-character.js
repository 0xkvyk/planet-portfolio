import { Buf, N, T } from './engine.js'
import { characterSprite } from './character.js'

const clamp = n => Math.max(0, Math.min(1, n))
const cache = new Map()

const poses = [
  { left: 5, right: 8, lf: 15, rf: 16 },
  { left: 7, right: 8, lf: 15, rf: 16 },
  { left: 8, right: 6, lf: 13, rf: 16 },
  { left: 8, right: 5, lf: 15, rf: 16 },
  { left: 8, right: 5, lf: 16, rf: 15 },
  { left: 8, right: 7, lf: 16, rf: 15 },
  { left: 6, right: 8, lf: 16, rf: 13 },
  { left: 5, right: 8, lf: 16, rf: 15 }
]

export function ropeCharacter(frame = 0) {
  const phase = Math.floor(frame) % 8

  if (cache.has(phase)) return cache.get(phase)

  const b = new Buf(14, 18)
  const pose = poses[phase]

  // Bent legs and grounded boot proportions.
  b.line(5, 12, 4, pose.lf, N.sil)
  b.line(6, 12, 5, pose.lf, N.rockL)

  b.line(8, 12, 9, pose.rf, N.sil)
  b.line(9, 12, 10, pose.rf, N.rock)

  b.rect(3, pose.lf, 3, 2, N.space)
  b.rect(8, pose.rf, 3, 2, N.space)

  // Compact olive jacket.
  b.poly([
    [4, 7], [9, 7],
    [11, 10], [9, 13],
    [4, 13], [3, 10]
  ], N.pD)

  b.rect(5, 8, 4, 4, N.pL)

  // Backpack.
  b.ell(6, 10, 3, 3, N.wSh)
  b.rect(4, 8, 4, 4, N.earth)
  b.rect(5, 9, 3, 2, N.skin)
  b.set(5, 8, N.flame)

  // Arms reach towards the central rope.
  b.line(4, 8, 3, 10, N.pD)
  b.line(3, 10, 6, pose.left, N.pL)

  b.line(9, 8, 11, 10, N.pD)
  b.line(11, 10, 7, pose.right, N.pL)

  // Rear-facing head.
  b.ell(7, 4, 4, 4, N.wSh)
  b.ell(7, 3, 3, 3, N.earth)
  b.line(5, 2, 8, 2, N.skin)

  b.set(3, 5, N.skin)
  b.set(10, 5, N.skin)

  // Headlamp strap.
  b.line(4, 3, 10, 3, N.sil)

  // Small metallic lamp housing.
  b.rect(8, 2, 3, 3, N.rockL)
  b.set(10, 3, N.core)
  b.set(9, 3, N.flame)

  // Rope remains between the hands.
  b.line(7, 0, 7, 17, N.tent)
  b.line(8, 0, 8, 17, N.earth)

  // Hands are drawn over the rope.
  b.rect(6, pose.left, 2, 2, N.skin)
  b.rect(7, pose.right, 2, 2, N.skin)

  // Harness buckle.
  b.set(7, 12, N.cloud)

  cache.set(phase, b)

  return b
}

// Each cycle contains a brief pause to change grip,
// followed by controlled downward movement.
export function cavernDescentPosition(progress, depth = 90) {
  const p = clamp(progress)
  const cycles = 8

  const cycle = Math.min(
    cycles - 1,
    Math.floor(p * cycles)
  )

  const local = p === 1
    ? 1
    : p * cycles - cycle

  const lowering = clamp(
    (local - 0.25) / 0.75
  )

  const eased =
    lowering * lowering *
    (3 - 2 * lowering)

  return {
    depth: depth * (cycle + eased) / cycles,
    frame: Math.min(7, Math.floor(local * 8))
  }
}

function copySprite(target, sprite, x, y) {
  const ox = Math.round(x - sprite.w / 2)
  const oy = Math.round(y - sprite.h + 1)

  for (let sy = 0; sy < sprite.h; sy++) {
    for (let sx = 0; sx < sprite.w; sx++) {
      const colour = sprite.d[sy * sprite.w + sx]

      if (colour !== T) {
        target.set(ox + sx, oy + sy, colour)
      }
    }
  }
}

// Restrict the headlamp effect to the dark cavern.
// Do not paint a solid geometric cone over everything.
function paintHeadlamp(B, x, y) {
  for (let dy = -10; dy <= 10; dy++) {
    for (let dx = 0; dx <= 28; dx++) {
      const px = Math.round(x + dx)
      const py = Math.round(y + dy)

      if (
        px < 0 || py < 0 ||
        px >= B.w || py >= B.h
      ) continue

      const spread = 3 + dx * 0.25

      if (Math.abs(dy) > spread) continue

      const colour = B.get(px, py)

      if (colour === N.space) continue

      // Selective mineral and sandstone highlights.
      if ((px * 7 + py * 11) % 5 !== 0) continue

      if (
        colour === N.earth ||
        colour === N.wSh
      ) {
        B.set(
          px, py,
          dx < 14 ? N.skin : N.dune
        )
      } else if (colour === N.oD) {
        B.set(px, py, N.oM)
      } else if (colour === N.oM) {
        B.set(px, py, N.oL)
      }
    }
  }
}

export function paintCavernDescent(
  B,
  entranceX,
  entranceY,
  progress,
  standing = false,
  reduced = false,
  floorDepth = 90
) {
  const position = cavernDescentPosition(
    progress,
    floorDepth
  )

  const feetY = entranceY + position.depth

  if (!reduced && position.depth > 14) {
    paintHeadlamp(
      B,
      entranceX + 3,
      feetY - 14
    )
  }

  const sprite = standing
    ? characterSprite(false, false, 0)
    : ropeCharacter(
        reduced ? 0 : position.frame
      )

  copySprite(
    B,
    sprite,
    entranceX,
    feetY
  )
}
