import { Buf, N } from './engine.js'

export const BOAT_ANGLE = 226

export const BOAT_GEOMETRY = {
  width: 100,
  height: 104,
  ladderX: 76,
  deckY: 54,
  waterY: 75,
  cabinDoorX: 40,
}

const cache = new Map()

export function expeditionBoat(frame = 0, ladderProgress = 0) {
  const phase = Math.floor(frame) % 8
  const ladder = Math.round(
    Math.max(0, Math.min(1, ladderProgress)) * 7
  )

  const key = `${phase}:${ladder}`

  if (cache.has(key)) return cache.get(key)

  const b = new Buf(100, 104)

  // ========================================
  // MAST AND SAIL
  // ========================================

  b.rect(65, 7, 3, 49, N.earth)
  b.rect(65, 8, 1, 46, N.skin)

  b.set(66, 5, N.flame)

  const wind = [0, 1, 2, 2, 1, 0, -1, -1][phase]

  // Main sail silhouette.
  b.poly([
    [68, 15],
    [69, 43],
    [86 + wind, 47],
    [79 + wind, 32]
  ], N.sil)

  b.poly([
    [69, 18],
    [70, 41],
    [84 + wind, 45],
    [78 + wind, 32]
  ], N.cloud)

  // sail highlights and fabric folds
  b.poly([
    [70, 21],
    [72, 39],
    [79 + wind, 42]
  ], N.star)

  b.line(73, 29, 78 + wind, 41, N.rockL)
  b.line(75, 34, 82 + wind, 44, N.cloud)

  // Sail boom.
  b.line(66, 47, 87, 47, N.earth)
  b.line(67, 46, 85, 46, N.skin)

  // Rigging.
  b.line(66, 8, 93, 53, N.rockL)
  b.line(65, 15, 46, 53, N.wSh)

  // Animated summit-style pennant.
  b.poly([
    [65, 7],
    [55, 8 + wind],
    [57, 11 + wind],
    [53, 13 + wind],
    [65, 15]
  ], N.tent)

  b.line(56, 9 + wind, 64, 8, N.fire)

  // ========================================
  // CAPTAIN'S CABIN
  // ========================================

  // Cabin shadow and wooden walls.
  b.rect(18, 30, 38, 25, N.wSh)
  b.rect(20, 32, 34, 23, N.earth)
  b.rect(20, 32, 30, 22, N.skin)

  for (let y = 35; y < 55; y += 5) {
    b.line(20, y, 53, y, N.wSh)
  }

  // Layered cabin roof.
  b.poly([
    [14, 31],
    [22, 24],
    [51, 24],
    [59, 31]
  ], N.earth)

  b.line(15, 30, 58, 30, N.tent)
  b.line(22, 24, 50, 24, N.fire)
  b.rect(17, 31, 40, 2, N.wSh)

  // Chimney.
  b.rect(26, 18, 6, 8, N.wSh)
  b.rect(25, 17, 8, 2, N.earth)
  b.set(26, 19, N.tent)

  // Warm cabin window.
  b.rect(24, 37, 12, 12, N.earth)
  b.rect(25, 38, 10, 10, N.tent)
  b.rect(26, 39, 8, 8, N.flame)
  b.rect(27, 40, 6, 6, N.core)

  b.rect(29, 38, 1, 10, N.wSh)
  b.rect(25, 43, 10, 1, N.wSh)

  // Cabin doorway.
  b.rect(40, 35, 12, 20, N.earth)
  b.rect(41, 36, 10, 19, N.wSh)

  b.rect(43, 38, 6, 7, N.skin)
  b.rect(43, 47, 6, 5, N.earth)

  b.set(49, 46, N.flame)
  b.set(49, 45, N.core)

  // ========================================
  // DECK AND WOODEN HULL
  // ========================================

  // Main hull silhouette.
  b.poly([
    [3, 54],
    [96, 54],
    [89, 65],
    [78, 75],
    [24, 76],
    [12, 69]
  ], N.earth)

  // Side-facing illuminated planks.
  b.poly([
    [8, 56],
    [92, 56],
    [85, 65],
    [76, 71],
    [24, 72],
    [15, 67]
  ], N.wSh)

  // Alternating plank shading.
  for (let y = 58; y <= 70; y += 4) {
    const inset = Math.floor((y - 56) * 0.7)

    b.line(
      10 + inset,
      y,
      92 - inset,
      y,
      N.earth
    )

    b.line(
      11 + inset,
      y + 1,
      90 - inset,
      y + 1,
      N.brick
    )
  }

  // Plank joints and tiny iron fasteners.
  for (let x = 20; x < 85; x += 9) {
    b.line(x, 59, x - 2, 63, N.earth)
    b.set(x + 1, 60, N.skin)
    b.set(x - 1, 65, N.wSh)
  }

  // Upper deck trim.
  b.rect(5, 53, 90, 4, N.brick)
  b.rect(7, 53, 86, 1, N.fire)
  b.rect(9, 56, 82, 1, N.earth)

  // Bow.
  b.poly([
    [90, 48],
    [96, 49],
    [98, 53],
    [91, 57],
    [87, 54]
  ], N.earth)

  b.line(91, 49, 96, 51, N.skin)

  // ========================================
  // CARGO AND EQUIPMENT
  // ========================================

  // Cargo crate.
  b.rect(7, 43, 11, 10, N.earth)
  b.rect(8, 44, 9, 8, N.skin)
  b.line(9, 45, 15, 51, N.wSh)
  b.line(15, 45, 9, 51, N.earth)

  // Spare provisions.
  b.rect(57, 45, 9, 8, N.wSh)
  b.rect(58, 46, 7, 6, N.skin)
  b.line(58, 46, 64, 51, N.earth)

  // Coiled rope on the deck.
  b.ell(60, 52, 5, 2, N.earth)
  b.ell(60, 51, 4, 2, N.skin)
  b.ell(60, 51, 2, 1, N.wSh)

  // Boarding railing.
  b.rect(70, 47, 2, 7, N.earth)
  b.rect(85, 47, 2, 7, N.earth)

  b.rect(70, 46, 17, 2, N.skin)

  // Opening in the railing for boarding.
  b.rect(73, 46, 7, 2, N.wSh)

  // Lifebuoy.
  b.ell(88, 60, 5, 5, N.earth)
  b.ell(88, 59, 4, 4, N.core)
  b.ell(88, 59, 2, 2, N.wSh)

  b.rect(84, 58, 2, 3, N.tent)
  b.rect(90, 58, 2, 3, N.tent)
  b.rect(87, 55, 3, 2, N.tent)
  b.rect(87, 62, 3, 2, N.tent)

  // ========================================
  // BOARDING LANTERN
  // ========================================

  b.line(72, 39, 72, 47, N.earth)
  b.line(72, 39, 77, 39, N.earth)

  b.rect(75, 40, 5, 7, N.wSh)
  b.rect(76, 41, 3, 5, N.tent)

  b.rect(
    76, 42, 3, 3,
    phase === 2 || phase === 6
      ? N.flame
      : N.core
  )

  b.rect(75, 40, 5, 1, N.earth)
  b.rect(75, 46, 5, 1, N.earth)

  // ========================================
  // RETRACTABLE ROPE LADDER
  // ========================================

  if (ladder === 0) {
    // Folded ladder attached to the railing.
    b.rect(73, 53, 7, 4, N.wSh)
    b.line(74, 54, 74, 58, N.skin)
    b.line(79, 54, 79, 58, N.skin)
    b.line(74, 56, 79, 56, N.earth)
    b.line(74, 58, 79, 58, N.skin)
  } else {
    const length = ladder * 4 + 8

    // Two suspension ropes.
    b.line(73, 53, 73, 54 + length, N.skin)
    b.line(79, 53, 79, 54 + length, N.earth)

    // Sequentially deployed wooden rungs.
    for (let i = 0; i < ladder + 2; i++) {
      const y = 56 + i * 4

      b.line(73, y, 79, y, N.wSh)
      b.line(74, y, 78, y, N.skin)
    }
  }

  // ========================================
  // WATERLINE FOAM
  // ========================================

  for (let i = 0; i < 13; i++) {
    const x = 14 + i * 6
    const y = 76 + (phase + i) % 3

    b.set(x, y, N.oL)

    if ((i + phase) % 3 === 0) {
      b.set(x + 1, y, N.cloud)
      b.set(x + 2, y, N.star)
    }
  }

  cache.set(key, b)

  return b
}
