import { Buf, N, T } from './engine.js'

const cache = new Map()

function windows(b, x, y, cols, rows, dx, dy, seed, frame) {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const px = x + col * dx
      const py = y + row * dy

      const value =
        (row * 17 + col * 31 + seed * 13) % 19

      const lit = value > 6
      const flicker =
        value === 12 && frame % 8 === 3

      b.rect(px - 1, py - 1, 4, 5, N.space)

      b.rect(
        px, py, 2, 3,
        lit && !flicker ? N.flame : N.dusk
      )

      if (lit && !flicker) {
        b.set(px, py, N.core)
      }
    }
  }
}

// Empire State Building
function empireState(frame) {
  const b = new Buf(40, 105)

  // Main limestone tower.
  b.rect(4, 41, 32, 64, N.rock)
  b.rect(5, 42, 19, 63, N.rockL)
  b.rect(25, 42, 11, 63, N.sil)

  // Stepped Art Deco setbacks.
  b.rect(8, 29, 24, 14, N.rockL)
  b.rect(12, 18, 16, 12, N.rock)
  b.rect(15, 10, 10, 10, N.rockL)

  // Architectural cornices.
  for (const [x, y, w] of [
    [4, 41, 32],
    [8, 29, 24],
    [12, 18, 16],
    [15, 10, 10]
  ]) {
    b.rect(x, y, w, 2, N.cloud)
    b.rect(x, y + 2, w, 1, N.sil)
  }

  // Vertical façade columns.
  for (const x of [7, 14, 21, 28, 34]) {
    b.rect(x, 45, 1, 57, N.sil)
  }

  windows(b, 9, 47, 4, 10, 7, 5, 3, frame)
  windows(b, 12, 34, 3, 1, 6, 5, 8, frame)

  // Illuminated crown.
  b.rect(16, 13, 8, 5, N.flame)
  b.rect(18, 11, 4, 6, N.core)
  b.rect(19, 5, 2, 8, N.cloud)

  // Antenna.
  b.line(20, 0, 20, 12, N.rockL)

  if (frame % 4 < 2) {
    b.set(20, 0, N.fire)
  }

  // Street-level entrance.
  b.rect(14, 94, 12, 11, N.sil)
  b.rect(16, 96, 8, 9, N.wSh)
  b.rect(18, 97, 4, 8, N.flame)

  b.rect(4, 92, 32, 2, N.cloud)

  return b
}

// Narrow Art Deco office tower
function decoTower(frame) {
  const b = new Buf(29, 76)

  b.rect(2, 20, 25, 56, N.sil)
  b.rect(3, 20, 16, 56, N.rock)
  b.rect(3, 20, 3, 56, N.rockL)

  b.rect(6, 12, 17, 10, N.rockL)

  b.poly([
    [8, 12], [14, 2],
    [20, 12]
  ], N.sil)

  b.poly([
    [10, 12], [14, 5],
    [17, 12]
  ], N.cloud)

  b.line(14, 0, 14, 7, N.rockL)

  for (const x of [5, 12, 19, 25]) {
    b.rect(x, 22, 1, 52, N.rockL)
  }

  windows(b, 7, 25, 3, 9, 7, 5, 5, frame)

  b.rect(2, 66, 25, 2, N.earth)
  b.rect(10, 69, 9, 7, N.wSh)
  b.rect(12, 70, 5, 6, N.fire)

  return b
}

// Times Square advertising tower
function timesSquare(frame) {
  const b = new Buf(48, 84)

  b.rect(2, 16, 44, 68, N.dusk)
  b.rect(4, 16, 29, 68, N.sil)
  b.rect(34, 16, 12, 68, N.space)

  // Central elevated advertising tower.
  b.rect(13, 3, 22, 46, N.rock)
  b.rect(15, 4, 18, 43, N.space)

  // Upper illuminated sign.
  b.rect(16, 5, 16, 12, N.tent)
  b.rect(17, 6, 14, 10, N.fire)
  b.ell(24, 11, 4, 4, N.flame)
  b.ell(24, 11, 2, 2, N.core)

  // Middle electronic display.
  b.rect(16, 20, 16, 18, N.oD)
  b.rect(17, 21, 14, 16, N.oM)

  const scan = frame % 8

  b.line(18, 23 + scan, 30, 23 + scan, N.oL)

  b.poly([
    [18, 34], [23, 25],
    [27, 29], [30, 35]
  ], N.cloud)

  // Large lower advertisement.
  b.rect(5, 43, 27, 20, N.space)
  b.rect(6, 44, 25, 18, N.brick)

  b.poly([
    [6, 60], [15, 46],
    [20, 50], [11, 61]
  ], N.fire)

  b.rect(18, 46, 11, 3, N.core)
  b.rect(20, 51, 9, 2, N.flame)
  b.rect(23, 55, 6, 2, N.skin)

  // Vertical neon signage.
  b.rect(36, 23, 7, 43, N.oD)

  for (let y = 25; y < 65; y += 5) {
    b.rect(
      37, y, 5, 3,
      (y + frame) % 3 === 0
        ? N.flame
        : N.oL
    )
  }

  // Illuminated shop fronts.
  b.rect(4, 69, 40, 3, N.fire)

  for (const x of [5, 15, 25, 35]) {
    b.rect(x, 73, 8, 11, N.wSh)
    b.rect(x + 1, 74, 6, 8, N.flame)
    b.rect(x + 4, 74, 1, 9, N.earth)
  }

  // Building edge highlights.
  b.line(3, 18, 3, 68, N.rockL)
  b.line(34, 18, 34, 68, N.oM)

  return b
}

// Flatiron-inspired wedge-shaped corner building
function flatiron(frame) {
  const b = new Buf(39, 63)

  b.poly([
    [3, 15], [20, 4],
    [36, 15], [36, 63],
    [3, 63]
  ], N.rock)

  b.poly([
    [3, 15], [20, 4],
    [20, 63], [3, 63]
  ], N.rockL)

  b.poly([
    [20, 4], [36, 15],
    [36, 63], [20, 63]
  ], N.sil)

  // Decorative cornices.
  b.line(3, 15, 20, 6, N.core)
  b.line(20, 6, 36, 15, N.cloud)

  b.rect(3, 18, 34, 2, N.earth)

  for (const y of [31, 46, 56]) {
    b.rect(3, y, 34, 1, N.wSh)
  }

  windows(b, 6, 23, 2, 6, 7, 5, 11, frame)
  windows(b, 24, 23, 2, 6, 6, 5, 4, frame)

  // Narrow central architectural edge.
  b.rect(19, 16, 2, 47, N.skin)

  // Street entrance.
  b.rect(14, 56, 11, 7, N.earth)
  b.rect(17, 57, 5, 6, N.flame)

  return b
}

// Modern glass office tower
function glassTower(frame) {
  const b = new Buf(31, 83)

  b.rect(2, 9, 27, 74, N.dusk)
  b.rect(3, 10, 18, 73, N.oD)
  b.rect(22, 10, 6, 73, N.space)

  b.rect(5, 5, 21, 5, N.rock)
  b.rect(10, 1, 11, 5, N.sil)

  for (let y = 13; y < 77; y += 6) {
    b.line(3, y, 27, y, N.sil)
  }

  for (const x of [5, 10, 15, 20, 25]) {
    b.rect(x, 11, 1, 65, N.dusk)
  }

  windows(b, 6, 14, 4, 10, 5, 6, 7, frame)

  // Reflections running along the glass corner.
  b.line(3, 12, 3, 76, N.oL)
  b.line(4, 12, 4, 33, N.oM)

  // Ground-floor lobby.
  b.rect(3, 76, 25, 7, N.sil)
  b.rect(6, 77, 19, 6, N.oM)
  b.rect(13, 77, 5, 6, N.flame)

  return b
}

// Brick apartment block and rooftop water tank
function apartment(frame) {
  const b = new Buf(30, 53)

  b.rect(2, 17, 26, 36, N.brick)
  b.rect(3, 17, 17, 36, N.tent)
  b.rect(21, 17, 7, 36, N.wSh)

  for (let y = 20; y < 52; y += 4) {
    b.line(3, y, 27, y, N.earth)
  }

  windows(b, 6, 22, 3, 5, 8, 6, 9, frame)

  // Roof cornice.
  b.rect(0, 15, 30, 3, N.earth)
  b.line(1, 15, 28, 15, N.skin)

  // Rooftop water tank supports.
  b.line(11, 9, 8, 15, N.sil)
  b.line(20, 9, 23, 15, N.sil)
  b.line(9, 13, 22, 13, N.rockL)

  // Wooden water tank.
  b.rect(10, 4, 12, 7, N.earth)
  b.ell(16, 4, 6, 3, N.wSh)
  b.rect(12, 5, 2, 5, N.skin)
  b.rect(15, 5, 1, 5, N.brick)

  b.line(10, 7, 21, 7, N.sil)
  b.line(10, 10, 21, 10, N.rockL)

  // Apartment entrance.
  b.rect(12, 44, 8, 9, N.earth)
  b.rect(14, 46, 4, 7, N.flame)

  return b
}

const factories = {
  empire: empireState,
  deco: decoTower,
  times: timesSquare,
  flatiron,
  glass: glassTower,
  apartment
}

export function newYorkBuilding(name, frame = 0) {
  const factory = factories[name]

  if (!factory) {
    throw new Error(`Unknown building: ${name}`)
  }

  const phase = Math.floor(frame) % 8
  const key = `${name}:${phase}`

  if (cache.has(key)) return cache.get(key)

  const sprite = factory(phase)

  cache.set(key, sprite)

  return sprite
}
