import { N } from './engine.js'

const clamp = n => Math.max(0, Math.min(1, n))

export const RESTORATION_DURATION = 5000

// Four separate shovel loads rather than
// continuously shrinking the excavation.
export function backfillAmount(progress) {
  const p = clamp(progress)

  if (p === 1) return 1

  const cycle = Math.floor(p * 4)
  const local = p * 4 - cycle

  const release = clamp(
    (local - 0.45) / 0.55
  )

  const eased = release * release *
    (3 - 2 * release)

  return (cycle + eased) / 4
}

export function paintBackfillSand(
  B, x, y, progress
) {
  const p = clamp(progress)

  if (p >= 1) return

  const stroke = (p * 4) % 1

  // Sand is released only during the
  // forward portion of the shovel stroke.
  if (stroke < 0.4) return

  const travel = (stroke - 0.4) / 0.6

  for (let i = 0; i < 18; i++) {
    const spread = Math.sin(i * 2.4) * 4

    const px = Math.round(
      x - 15 + travel * 30 + spread
    )

    const py = Math.round(
      y - Math.sin(travel * Math.PI) *
      (7 + i % 5) + travel * 7
    )

    B.set(
      px,
      py,
      [N.earth, N.dune, N.skin][i % 3]
    )
  }
}

export function paintSettlingSediment(
  B, x, y, progress
) {
  const p = clamp(progress)

  if (p >= 1) return

  const remaining = 1 - p

  // Loose grains and small stones fall
  // into the remaining opening.
  for (let i = 0; i < 20; i++) {
    const age = (p * 3 + i / 20) % 1

    const dx = Math.sin(i * 2.4) *
      9 * remaining

    const dy = age * 14 * remaining

    B.set(
      Math.round(x + dx),
      Math.round(y + dy),
      i % 3 === 0 ? N.rockL :
      i % 3 === 1 ? N.dune : N.earth
    )
  }
}

export function paintWeatheredSand(
  B, x, y, age
) {
  if (age >= RESTORATION_DURATION) return

  const p = clamp(age / RESTORATION_DURATION)
  const remaining = 1 - p

  // A disturbed patch gradually blends
  // back into the surrounding desert.
  for (let dx = -13; dx <= 13; dx++) {
    for (let dy = -1; dy <= 3; dy++) {
      const grain =
        ((dx + 20) * 17 + dy * 11) % 23

      if (grain / 23 > remaining) continue

      const curve = Math.round(dx * dx / 524)

      B.set(
        x + dx,
        y + dy + curve,
        grain % 2 ? N.dune : N.earth
      )
    }
  }

  // Wind carries away the final loose grains.
  for (let i = 0; i < 9; i++) {
    const life = (p * 2 + i / 9) % 1

    if (i / 9 > remaining) continue

    B.set(
      Math.round(x - 10 + life * 30),
      Math.round(y - Math.sin(life * Math.PI) * 3),
      i % 2 ? N.dune : N.skin
    )
  }
}
