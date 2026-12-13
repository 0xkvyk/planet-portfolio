import { N } from './engine.js'

const clamp = n => Math.max(0, Math.min(1, n))

export function paintChamberEntrance(
  B,
  x,
  y,
  opening,
  ropeProgress,
  phase = 0
) {
  const p = clamp(opening)
  const rope = clamp(ropeProgress)

  if (p <= 0) return

  // Gradually expose an irregular entrance.
  const width = Math.round(7 * p)

  for (let dx = -width; dx <= width; dx++) {
    const depth = Math.round(
      12 * p *
      Math.sqrt(
        Math.max(
          0,
          1 - (dx / Math.max(1, width + 1)) ** 2
        )
      )
    )

    for (let dy = 0; dy < depth; dy++) {
      B.set(
        x + dx,
        y + dy,
        dy < 2 ? N.wSh : N.space
      )
    }

    B.set(x + dx, y + depth, N.earth)
  }

  // Fractured sandstone around the opening.
  B.poly([
    [x - 10, y],
    [x - 9, y - 4],
    [x - 5, y - 3],
    [x - 6, y]
  ], N.earth)

  B.line(
    x - 9, y - 4,
    x - 5, y - 3,
    N.skin
  )

  B.poly([
    [x + 6, y],
    [x + 8, y - 3],
    [x + 11, y - 1],
    [x + 12, y]
  ], N.wSh)

  // Falling debris during the collapse.
  if (p < 0.95) {
    for (let i = 0; i < 12; i++) {
      const age = (p * 3 + i / 12) % 1

      const dx = Math.round(
        Math.sin(i * 2.4) * width
      )

      const dy = Math.round(age * 21)

      B.set(
        x + dx,
        y + dy,
        i % 3 === 0 ? N.skin :
        i % 3 === 1 ? N.dune : N.earth
      )
    }
  }

  if (rope <= 0) return

  // Solid sandstone anchor beside the entrance.
  B.poly([
    [x - 18, y],
    [x - 17, y - 7],
    [x - 12, y - 10],
    [x - 8, y - 6],
    [x - 8, y]
  ], N.earth)

  B.poly([
    [x - 16, y - 6],
    [x - 12, y - 9],
    [x - 10, y - 5],
    [x - 13, y - 2]
  ], N.skin)

  B.line(
    x - 16, y - 6,
    x - 12, y - 9,
    N.dune
  )

  // Rope wrapped around the anchor.
  B.line(
    x - 17, y - 5,
    x - 9, y - 4,
    N.tent
  )

  B.line(
    x - 16, y - 4,
    x - 9, y - 3,
    N.fire
  )

  // Small knot beside the rock.
  B.ell(x - 10, y - 3, 2, 2, N.wSh)
  B.set(x - 10, y - 4, N.flame)

  // Rope runs from the anchor into the shaft.
  B.line(
    x - 9, y - 3,
    x, y + 1,
    N.tent
  )

  B.line(
    x - 9, y - 4,
    x, y,
    N.fire
  )

  // Deploy the rope gradually into the chamber.
  const length = Math.round(90 * rope)

  for (let dy = 0; dy <= length; dy++) {
    const sway = Math.round(
      Math.sin(dy * 0.12 + phase * 0.15) *
      Math.min(1, dy / 20) *
      (1 - rope)
    )

    B.set(x + sway, y + dy, N.tent)
    B.set(x + sway + 1, y + dy, N.earth)

    if (dy % 4 === 0) {
      B.set(x + sway, y + dy, N.flame)
    }
  }
}
