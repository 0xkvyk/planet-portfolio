import { N } from './engine.js'

const clamp = n => Math.max(0, Math.min(1, n))

export const EXCAVATION_GEOMETRY = {
  width: 34,
  depth: 17,
  centreOffset: 15,
}

export function excavationDepth(progress, offset) {
  const p = clamp(progress)

  const halfWidth =
    EXCAVATION_GEOMETRY.width / 2

  const u = Math.abs(offset) / halfWidth

  if (u >= 1 || p === 0) return 0

  // Curved, irregular excavation rather than
  // a rectangular hole.
  const profile = Math.pow(1 - u * u, 0.65)

  const uneven =
    Math.sin(offset * 1.7) * 0.7 +
    Math.sin(offset * 0.5) * 0.5

  return Math.max(
    0,
    Math.round(
      EXCAVATION_GEOMETRY.depth *
      p * profile + uneven * p
    )
  )
}

export function radialSurface(
  x, cx, cy, radius
) {
  const dx = x - cx

  return cy - Math.sqrt(
    Math.max(0, radius * radius - dx * dx)
  )
}

export function paintExcavationPit(
  B,
  cx,
  cy,
  radius,
  progress
) {
  const p = clamp(progress)

  if (p <= 0) return

  const centre =
    cx + EXCAVATION_GEOMETRY.centreOffset

  const halfWidth =
    EXCAVATION_GEOMETRY.width / 2

  // Remove the visible upper terrain layer.
  for (
    let offset = -halfWidth;
    offset <= halfWidth;
    offset++
  ) {
    const x = Math.round(centre + offset)

    const surface = Math.round(
      radialSurface(x, cx, cy, radius)
    )

    const depth = excavationDepth(p, offset)

    if (depth === 0) continue

    for (let y = 0; y < depth; y++) {
      // Deep shadow inside the recessed pit.
      B.set(
        x,
        surface + y,
        y < 2 ? N.space : N.wSh
      )
    }

    // Exposed sediment at the bottom.
    B.set(x, surface + depth, N.earth)
    B.set(x, surface + depth + 1, N.dune)

    // Small embedded stones.
    if ((offset * 7 + 31) % 5 === 0) {
      B.set(
        x,
        surface + depth,
        N.rockL
      )
    }

    // Irregular exposed sediment.
    if (depth > 5 && offset % 3 === 0) {
      B.set(
        x,
        surface + depth - 2,
        N.skin
      )
    }
  }

  // Loose excavated sand accumulates behind
  // the character on the surface.
  const moundHeight = Math.round(p * 6)
  const moundWidth = Math.round(p * 11)
  const moundCentre = cx - 15

  for (let dx = -moundWidth;
       dx <= moundWidth; dx++) {

    const x = Math.round(moundCentre + dx)

    const ground = Math.round(
      radialSurface(x, cx, cy, radius)
    )

    const height = Math.round(
      moundHeight *
      (1 - Math.abs(dx) /
        Math.max(1, moundWidth))
    )

    for (let y = 0; y < height; y++) {
      B.set(
        x,
        ground - y,
        y === height - 1
          ? N.dune
          : (dx + y) % 4 === 0
            ? N.skin
            : N.earth
      )
    }
  }
}
