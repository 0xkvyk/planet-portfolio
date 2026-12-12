import { Buf, N, T } from './engine.js'

export const CHAMBER = {
  width: 112,
  height: 100,
  entranceX: 66,
  entranceY: 0,
  floorY: 87,
  amberX: 27,
  amberY: 73
}

const clamp = n => Math.max(0, Math.min(1, n))

function texture(x, y) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return n - Math.floor(n)
}

// Irregular natural cavern boundaries.
const outline = [
  [60, 0], [72, 0],
  [73, 13], [70, 25],
  [85, 32], [98, 44],
  [108, 59], [106, 76],
  [96, 88], [79, 94],
  [56, 96], [32, 93],
  [12, 84], [4, 70],
  [5, 53], [18, 41],
  [39, 33], [59, 28],
  [62, 15]
]

function crystal(b, x, y, height, colour, highlight) {
  b.poly([
    [x - 3, y],
    [x - 3, y - height + 4],
    [x, y - height],
    [x + 4, y - height + 5],
    [x + 3, y]
  ], N.dusk)

  b.poly([
    [x - 2, y - 1],
    [x - 2, y - height + 4],
    [x, y - height + 1],
    [x + 2, y - 2]
  ], colour)

  b.line(
    x, y - height + 1,
    x, y - 2,
    highlight
  )

  b.set(x + 1, y - height + 4, N.star)
}

function amberSpecimen(b) {
  const x = CHAMBER.amberX
  const y = CHAMBER.amberY

  // Natural rock pedestal.
  b.poly([
    [x - 11, y + 12],
    [x - 8, y + 3],
    [x + 8, y + 2],
    [x + 12, y + 12]
  ], N.wSh)

  b.line(x - 7, y + 3, x + 6, y + 3, N.skin)

  // Irregular polished amber.
  b.poly([
    [x - 10, y - 5],
    [x - 6, y - 14],
    [x + 4, y - 16],
    [x + 10, y - 10],
    [x + 11, y - 1],
    [x + 5, y + 5],
    [x - 5, y + 5]
  ], N.brick)

  b.poly([
    [x - 8, y - 5],
    [x - 5, y - 12],
    [x + 3, y - 14],
    [x + 8, y - 9],
    [x + 9, y - 2],
    [x + 4, y + 3],
    [x - 5, y + 3]
  ], N.fire)

  b.ell(x, y - 5, 7, 9, N.flame)

  // Amber reflections.
  b.line(
    x - 5, y - 11,
    x - 7, y - 5,
    N.core
  )

  b.line(
    x - 4, y - 12,
    x + 1, y - 13,
    N.core
  )

  // Small preserved prehistoric insect.
  b.ell(x, y - 4, 2, 4, N.earth)
  b.ell(x, y - 9, 2, 2, N.wSh)

  // Delicate wings.
  b.poly([
    [x - 1, y - 6],
    [x - 7, y - 10],
    [x - 6, y - 4],
    [x - 1, y - 3]
  ], N.dune)

  b.poly([
    [x + 1, y - 6],
    [x + 7, y - 10],
    [x + 6, y - 4],
    [x + 1, y - 3]
  ], N.dune)

  // Six slender legs.
  for (let i = 0; i < 3; i++) {
    const ly = y - 7 + i * 3

    b.line(x - 1, ly, x - 5, ly + 2, N.earth)
    b.line(x + 1, ly, x + 5, ly + 2, N.earth)
  }

  // Antennae.
  b.line(x - 1, y - 10, x - 4, y - 13, N.wSh)
  b.line(x + 1, y - 10, x + 4, y - 13, N.wSh)

  b.set(x + 8, y - 3, N.core)
}

export function amberChamber(frame = 0, opened = 1) {
  const b = new Buf(CHAMBER.width, CHAMBER.height)

  // The outer rock edge and inner chamber.
  b.poly(outline, N.earth)

  b.poly([
    [63, 0], [69, 0],
    [70, 28], [82, 35],
    [96, 47], [104, 61],
    [102, 76], [93, 85],
    [77, 90], [56, 92],
    [34, 89], [15, 81],
    [8, 68], [10, 55],
    [21, 44], [41, 37],
    [64, 28]
  ], N.space)

  // Mineral and sandstone texture.
  for (let y = 0; y < b.h; y++) {
    for (let x = 0; x < b.w; x++) {
      const colour = b.get(x, y)

      if (colour !== N.earth) continue

      const grain = texture(x, y)

      if (grain > 0.82) b.set(x, y, N.wSh)
      else if (grain < 0.12) b.set(x, y, N.rockL)
    }
  }

  // Uneven rocky cavern floor.
  b.poly([
    [12, 80], [31, 83],
    [45, 86], [67, 87],
    [86, 83], [101, 79],
    [96, 88], [78, 93],
    [33, 92], [15, 84]
  ], N.wSh)

  // Hanging stalactites.
  for (const [x, y, h] of [
    [23, 43, 10],
    [39, 35, 15],
    [51, 32, 11],
    [78, 35, 10],
    [91, 43, 13]
  ]) {
    b.poly([
      [x - 4, y],
      [x + 4, y],
      [x + 1, y + h]
    ], N.earth)

    b.line(
      x - 2, y + 1,
      x + 1, y + h - 2,
      N.rockL
    )
  }

  // Mineral formations.
  crystal(b, 14, 81, 16, N.oM, N.oL)
  crystal(b, 20, 83, 10, N.oD, N.oL)
  crystal(b, 91, 84, 19, N.oM, N.cloud)
  crystal(b, 98, 81, 13, N.oD, N.oL)
  crystal(b, 84, 86, 9, N.oM, N.star)

  // Shallow underground pool.
  b.ell(62, 88, 19, 3, N.oD)
  b.ell(62, 87, 17, 2, N.oM)

  const ripple = Math.floor(frame) % 5

  b.line(
    48 + ripple, 87,
    59 + ripple, 87,
    N.oL
  )

  b.set(70 - ripple, 88, N.cloud)

  // A falling water droplet.
  const drop = Math.floor(frame * 2) % 24

  b.set(79, 48 + drop, N.oL)

  // Amber discovery.
  amberSpecimen(b)

  // Preserve an undisturbed entrance before excavation.
  if (clamp(opened) < 1) {
    const cover = Math.round((1 - clamp(opened)) * 28)

    b.rect(60, 0, 13, cover, N.earth)

    for (let y = 0; y < cover; y++) {
      b.set(61 + y % 10, y, N.dune)
    }
  }

  return b
}
