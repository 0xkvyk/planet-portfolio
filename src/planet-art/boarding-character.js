import { Buf, N, T } from './engine.js'

const cache = new Map()

const poses = [
  { lh: 5, rh: 8, lf: 15, rf: 17 },
  { lh: 3, rh: 8, lf: 15, rf: 17 },
  { lh: 3, rh: 7, lf: 13, rf: 17 },
  { lh: 5, rh: 9, lf: 15, rf: 17 },
  { lh: 8, rh: 5, lf: 17, rf: 15 },
  { lh: 8, rh: 3, lf: 17, rf: 15 },
  { lh: 7, rh: 3, lf: 17, rf: 13 },
  { lh: 9, rh: 5, lf: 17, rf: 15 },
]

export function boardingCharacter(frame = 0) {
  const phase = Math.floor(frame) % 8

  if (cache.has(phase)) return cache.get(phase)

  const b = new Buf(14, 20)
  const pose = poses[phase]

  // Bent legs and dark hiking boots.
  b.line(5, 12, 4, pose.lf, N.sil)
  b.line(6, 12, 5, pose.lf, N.rockL)

  b.line(8, 12, 9, pose.rf, N.sil)
  b.line(9, 12, 10, pose.rf, N.rockL)

  b.rect(3, pose.lf, 3, 2, N.space)
  b.rect(8, pose.rf, 3, 2, N.space)

  // Olive jacket.
  b.poly([
    [4, 7], [9, 7], [11, 10],
    [9, 14], [4, 14], [2, 10]
  ], N.pD)

  b.rect(5, 8, 4, 5, N.pL)

  // Alternating arms reaching for ladder rungs.
  b.line(4, 8, 2, pose.lh, N.pD)
  b.line(5, 8, 3, pose.lh, N.pL)

  b.line(9, 8, 11, pose.rh, N.pD)
  b.line(10, 8, 12, pose.rh, N.pL)

  // Hands.
  b.rect(2, pose.lh, 2, 2, N.skin)
  b.rect(11, pose.rh, 2, 2, N.skin)

  // Rounded backpack.
  b.ell(7, 10, 3, 4, N.wSh)
  b.ell(7, 9, 2, 3, N.earth)

  b.rect(5, 10, 4, 2, N.skin)
  b.set(6, 10, N.flame)

  // Backpack straps.
  b.line(4, 8, 4, 12, N.earth)
  b.line(9, 8, 9, 12, N.earth)

  // Rear-facing head.
  b.ell(7, 4, 4, 4, N.wSh)
  b.ell(7, 3, 3, 3, N.earth)

  b.line(5, 2, 8, 2, N.skin)

  b.set(3, 5, N.skin)
  b.set(10, 5, N.skin)

  // Jacket collar.
  b.rect(5, 7, 4, 1, N.pL)

  cache.set(phase, b)

  return b
}

export function boardingPosition(progress) {
  const p = Math.max(0, Math.min(1, progress))

  const cycles = 5
  const cycle = Math.min(cycles - 1, Math.floor(p * cycles))
  const local = p === 1 ? 1 : p * cycles - cycle

  // Reach and plant feet first, then pull the body upwards.
  const pull = Math.max(0, Math.min(1, (local - 0.3) / 0.7))
  const eased = pull * pull * (3 - 2 * pull)

  const distance = (cycle + eased) / cycles

  return {
    x: 76,
    y: 96 - distance * 43,
    frame: Math.min(7, Math.floor(local * 8)),
  }
}

export function paintBoardingCharacter(target, progress) {
  const position = boardingPosition(progress)
  const sprite = boardingCharacter(position.frame)

  const ox = Math.round(position.x - sprite.w / 2)
  const oy = Math.round(position.y - sprite.h + 1)

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const colour = sprite.d[y * sprite.w + x]

      if (colour !== T) {
        target.set(ox + x, oy + y, colour)
      }
    }
  }

  // Small droplets fall from the wet boots.
  if (progress < 0.85) {
    for (let i = 0; i < 3; i++) {
      const offset = (position.frame + i * 3) % 8

      target.set(
        72 + i * 4,
        Math.round(position.y + offset),
        i % 2 ? N.cloud : N.oL
      )
    }
  }
}
