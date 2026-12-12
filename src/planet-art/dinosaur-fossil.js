import { Buf, N, T } from './engine.js'

export const FOSSIL_ANGLE = 326

export const FOSSIL_GEOMETRY = {
  width: 108,
  height: 42,
  groundY: 40,
  skullX: 86,
  skullY: 26,
  excavationX: 88
}

const cache = new Map()

function bone(b, x1, y1, x2, y2, thickness = 2) {
  for (let offset = -thickness; offset <= thickness; offset++) {
    b.line(x1, y1 + offset, x2, y2 + offset, N.earth)
  }

  b.line(x1, y1, x2, y2, N.skin)
  b.line(x1, y1 - 1, x2, y2 - 1, N.core)

  b.ell(x1, y1, thickness + 1, thickness, N.wSh)
  b.ell(x2, y2, thickness + 1, thickness, N.wSh)

  b.line(x1 - 1, y1 - 1, x1 + 1, y1 - 1, N.flame)
  b.line(x2 - 1, y2 - 1, x2 + 1, y2 - 1, N.core)
}

export function dinosaurFossil(excavation = 0, frame = 0) {
  const exposed = Math.round(
    Math.max(0, Math.min(1, excavation)) * 12
  )

  const phase = Math.floor(frame) % 8
  const key = `${exposed}:${phase}`

  if (cache.has(key)) return cache.get(key)

  const b = new Buf(108, 42)

  // Ground contact shadows.
  
  

  // ----------------------------------------
  // LONG SKELETAL TAIL
  // ----------------------------------------

  const tail = [
    [4, 35], [10, 34], [16, 32],
    [22, 30], [28, 27], [34, 25],
    [40, 23], [46, 23]
  ]

  for (let i = 1; i < tail.length; i++) {
    const [x, y] = tail[i - 1]
    const [nx, ny] = tail[i]

    const size = i < 3 ? 1 : 2

    bone(b, x, y, nx, ny, size)

    // Vertebral projections.
    b.line(nx, ny, nx - 1, ny - size - 2, N.skin)
    b.set(nx - 1, ny - size - 2, N.core)
  }

  // ----------------------------------------
  // FAR HIND LIMB
  // ----------------------------------------

  bone(b, 49, 27, 38, 33, 3)
  bone(b, 38, 33, 48, 38, 2)

  for (let i = 0; i < 3; i++) {
    b.line(48, 37, 54 + i * 2, 39, N.skin)
  }

  // ----------------------------------------
  // RIB CAGE
  // ----------------------------------------

  for (let i = 0; i < 7; i++) {
    const x = 45 + i * 4

    const top = 21 - Math.round(
      Math.sin(i / 6 * Math.PI) * 3
    )

    const depth = 9 + Math.round(
      Math.sin(i / 6 * Math.PI) * 6
    )

    const rib = [
      [x, top],
      [x + 3, top + 4],
      [x + 4, top + depth - 3],
      [x + 1, top + depth],
      [x - 2, top + depth + 1]
    ]

    for (let j = 1; j < rib.length; j++) {
      const [ax, ay] = rib[j - 1]
      const [bx, by] = rib[j]

      b.line(ax, ay, bx, by, N.earth)
      b.line(ax + 1, ay, bx + 1, by, N.skin)
      b.line(ax, ay - 1, bx, by - 1, N.core)
    }
  }

  // ----------------------------------------
  // SPINAL COLUMN
  // ----------------------------------------

  for (let i = 0; i < 9; i++) {
    const x = 42 + i * 4
    const y = 21 - Math.round(
      Math.sin(i / 8 * Math.PI) * 3
    )

    b.ell(x, y, 3, 2, N.earth)
    b.ell(x, y - 1, 2, 2, N.skin)

    b.line(x - 1, y - 2, x + 1, y - 2, N.core)
    b.set(x, y - 4, N.flame)
  }

  // Pelvis.
  b.poly([
    [40, 21], [48, 18],
    [57, 21], [54, 27],
    [44, 28], [38, 25]
  ], N.wSh)

  b.poly([
    [42, 21], [49, 19],
    [54, 22], [51, 25],
    [43, 25]
  ], N.skin)

  b.ell(48, 24, 3, 2, N.earth)
  b.line(43, 21, 51, 20, N.core)

  // ----------------------------------------
  // NEAR HIND LIMB
  // ----------------------------------------

  bone(b, 48, 25, 35, 32, 3)
  bone(b, 35, 32, 43, 38, 2)

  // Ankle and individual toe bones.
  b.ell(43, 38, 3, 2, N.skin)

  for (let i = 0; i < 3; i++) {
    b.line(43, 38, 48 + i * 3, 39, N.earth)
    b.line(44, 37, 48 + i * 3, 38, N.core)
  }

  // ----------------------------------------
  // SHORT FORELIMBS
  // ----------------------------------------

  bone(b, 71, 27, 76, 32, 1)
  bone(b, 76, 32, 81, 30, 1)

  b.line(81, 30, 84, 30, N.core)
  b.line(81, 31, 83, 33, N.skin)

  // Curved neck vertebrae.
  for (let i = 0; i < 5; i++) {
    const x = 74 + i * 3
    const y = 21 + Math.round(i * 1.1)

    b.ell(x, y, 3, 2, N.earth)
    b.ell(x, y - 1, 2, 2, N.skin)
    b.set(x, y - 2, N.core)
  }

  // ----------------------------------------
  // DETAILED TYRANNOSAUR SKULL
  // ----------------------------------------

  // Skull outline.
  b.poly([
    [77, 24], [79, 15],
    [85, 11], [95, 12],
    [101, 17], [105, 21],
    [103, 27], [94, 28],
    [86, 26], [79, 29]
  ], N.earth)

  // Weathered outer bone.
  b.poly([
    [79, 23], [81, 16],
    [86, 13], [94, 14],
    [100, 18], [103, 22],
    [101, 25], [93, 26],
    [86, 24]
  ], N.skin)

  // Upper skull highlights.
  b.line(82, 16, 87, 13, N.core)
  b.line(87, 13, 94, 14, N.core)
  b.line(95, 15, 100, 19, N.flame)

  // Large recessed eye socket.
  b.ell(86, 19, 5, 5, N.wSh)
  b.ell(86, 19, 3, 4, N.space)

  // Secondary skull opening.
  b.ell(94, 21, 4, 3, N.wSh)
  b.ell(94, 21, 2, 2, N.space)

  // Nasal opening.
  b.ell(101, 22, 2, 2, N.earth)
  b.set(101, 21, N.space)

  // Weathered cracks.
  b.line(89, 14, 91, 17, N.earth)
  b.line(91, 17, 89, 19, N.wSh)

  b.line(81, 22, 83, 25, N.wSh)
  b.set(97, 16, N.core)

  // Open interior of the mouth.
  b.poly([
    [86, 25], [103, 27],
    [99, 33], [88, 32]
  ], N.space)

  // Lower jaw.
  b.poly([
    [82, 27], [87, 32],
    [99, 33], [104, 29],
    [103, 34], [97, 36],
    [86, 34], [81, 30]
  ], N.earth)

  b.line(84, 29, 89, 33, N.skin)
  b.line(89, 33, 98, 34, N.core)
  b.line(98, 34, 103, 31, N.skin)

  // Upper teeth.
  for (let i = 0; i < 7; i++) {
    const x = 88 + i * 2
    const y = 26 + Math.floor(i / 4)

    b.line(x, y, x, y + 2 + i % 2, N.core)
    b.set(x + 1, y, N.skin)
  }

  // Lower teeth.
  for (let i = 0; i < 6; i++) {
    const x = 90 + i * 2
    b.line(x, 33, x, 31 + i % 2, N.flame)
  }

  // ----------------------------------------
  // SCATTERED FOSSIL FRAGMENTS
  // ----------------------------------------

  bone(b, 19, 38, 24, 37, 1)
  bone(b, 60, 38, 65, 36, 1)

  b.set(10, 39, N.core)
  b.set(72, 39, N.skin)
  b.set(105, 38, N.flame)

  // ----------------------------------------
  // PARTIALLY BURIED LOWER SKELETON
  // ----------------------------------------

  // Sand coverage decreases during excavation.
  const cover = Math.round(7 * (1 - exposed / 12))

  if (cover > 0) {
    for (let y = 0; y < b.h; y++) {
      for (let x = 0; x < b.w; x++) {
        const grain = (x * 17 + y * 29) % 19

        if (grain >= cover) continue
        if (b.get(x, y) === T) continue

        b.set(x, y, grain % 2 ? N.earth : N.dune)
      }
    }
  }

  // Sparse wind-driven sand grains.
  for (let i = 0; i < 5; i++) {
    const x = 8 + (i * 19 + phase * 3) % 94
    const y = 37 + i % 3

    b.set(x, y, i % 2 ? N.dune : N.skin)
  }

  cache.set(key, b)

  return b
}
