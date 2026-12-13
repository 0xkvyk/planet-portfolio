import { Buf, N } from './engine.js'

const cache = new Map()

// Restrained lighting with consistent architectural patterns.
function windowPane(b, x, y, w, h, lit = false) {
  b.rect(x, y, w, h, N.space)
  b.rect(x + 1, y + 1, w - 2, h - 2,
    lit ? N.skin : N.oD)

  if (!lit) {
    b.line(x + 1, y + 1, x + 1, y + h - 2, N.oM)
  } else {
    b.set(x + 1, y + 1, N.flame)
  }
}

// Modern residential tower with recessed balconies.
function residence() {
  const b = new Buf(40, 78)

  // Main architectural silhouette.
  b.rect(5, 10, 30, 68, N.sil)
  b.rect(6, 10, 23, 68, N.rock)
  b.rect(29, 10, 6, 68, N.dusk)

  // Clean vertical concrete edges.
  b.rect(5, 10, 2, 68, N.rockL)
  b.rect(27, 10, 2, 68, N.cloud)

  // Recessed glass balconies.
  for (let floor = 0; floor < 8; floor++) {
    const y = 15 + floor * 7

    b.rect(9, y, 16, 5, N.oD)

    windowPane(b, 10, y, 6, 5, floor % 4 === 1)
    windowPane(b, 18, y, 6, 5, floor % 5 === 2)

    // Thin balcony railings.
    b.line(8, y + 5, 26, y + 5, N.rockL)
    b.set(9, y + 4, N.oL)
    b.set(25, y + 4, N.oM)

    // Concrete floor slab.
    b.rect(7, y + 6, 20, 1, N.cloud)
  }

  // Rooftop terrace.
  b.rect(5, 8, 30, 3, N.rockL)
  b.rect(9, 4, 19, 5, N.dusk)

  // Integrated rooftop garden.
  b.rect(11, 6, 15, 3, N.earth)

  for (const x of [12, 17, 23]) {
    b.ell(x, 4, 3, 3, N.pD)
    b.set(x - 1, 2, N.pL)
  }

  // Ground-floor entrance.
  b.rect(10, 70, 20, 8, N.dusk)
  b.rect(14, 71, 12, 7, N.oM)
  b.rect(18, 71, 1, 7, N.rockL)

  return b
}

// Signature contemporary glass skyscraper.
function signatureTower() {
  const b = new Buf(43, 103)

  // Tapered architectural silhouette.
  b.poly([
    [7, 102],
    [7, 25],
    [13, 12],
    [26, 5],
    [34, 18],
    [37, 102]
  ], N.dusk)

  // Main glass façade.
  b.poly([
    [9, 101],
    [9, 26],
    [15, 14],
    [26, 8],
    [29, 20],
    [30, 101]
  ], N.oD)

  // Darker side elevation.
  b.poly([
    [26, 8],
    [34, 18],
    [37, 102],
    [30, 102],
    [29, 20]
  ], N.sil)

  // Tall restrained glass reflections.
  b.line(10, 28, 10, 95, N.oM)
  b.line(15, 18, 15, 96, N.oM)
  b.line(26, 11, 29, 95, N.oL)

  // Horizontal floor divisions.
  for (let y = 28; y < 96; y += 7) {
    b.line(10, y, 29, y, N.dusk)
    b.line(31, y, 35, y, N.space)
  }

  // A few selectively illuminated offices.
  for (const [x, y] of [
    [12, 34], [21, 48], [15, 63],
    [24, 77], [12, 84], [21, 91]
  ]) {
    b.rect(x, y, 3, 3, N.skin)
    b.set(x, y, N.flame)
  }

  // Architectural crown lighting.
  b.line(13, 12, 26, 5, N.cloud)
  b.line(26, 5, 34, 18, N.rockL)

  // Small aviation warning light.
  b.line(26, 0, 26, 6, N.rockL)
  b.set(26, 0, N.tent)

  // Contemporary entrance lobby.
  b.rect(10, 94, 25, 9, N.space)
  b.rect(12, 95, 21, 8, N.oM)
  b.rect(17, 95, 1, 8, N.rockL)
  b.rect(26, 95, 1, 8, N.rockL)
  b.rect(19, 97, 6, 6, N.skin)

  return b
}

// Modern office and street-level cafe.
function commercial() {
  const b = new Buf(43, 60)

  b.rect(3, 5, 37, 55, N.sil)
  b.rect(4, 5, 27, 55, N.rock)
  b.rect(31, 5, 9, 55, N.dusk)

  // Flat roof and clean architectural trim.
  b.rect(2, 3, 39, 3, N.rockL)
  b.rect(7, 0, 24, 3, N.dusk)

  // Large office windows.
  for (let floor = 0; floor < 5; floor++) {
    const y = 9 + floor * 8

    windowPane(b, 7, y, 10, 6, floor === 1)
    windowPane(b, 19, y, 10, 6, floor === 3)

    b.line(5, y + 7, 30, y + 7, N.rockL)
  }

  // Glass side elevation.
  for (let y = 10; y < 48; y += 8) {
    b.rect(33, y, 5, 5, N.oD)
    b.set(33, y, N.oM)
  }

  // Minimalist cafe canopy.
  b.rect(4, 49, 28, 2, N.earth)
  b.rect(4, 48, 28, 1, N.skin)

  // Warm ground-floor glazing.
  b.rect(6, 52, 23, 8, N.wSh)
  b.rect(7, 53, 21, 7, N.skin)

  b.rect(13, 52, 1, 8, N.earth)
  b.rect(22, 52, 1, 8, N.earth)

  // Subtle interior counter and lights.
  b.rect(8, 57, 5, 2, N.earth)
  b.set(10, 54, N.core)
  b.set(25, 54, N.flame)

  return b
}

// Low-rise building near the mountain transition.
function lowRise() {
  const b = new Buf(32, 34)

  b.rect(3, 6, 26, 28, N.rock)
  b.rect(4, 6, 19, 28, N.rockL)
  b.rect(24, 6, 5, 28, N.sil)

  // Flat roof.
  b.rect(2, 4, 28, 3, N.dusk)
  b.rect(3, 4, 25, 1, N.cloud)

  windowPane(b, 6, 10, 7, 9, false)
  windowPane(b, 16, 10, 7, 9, true)

  b.rect(5, 20, 23, 2, N.sil)

  windowPane(b, 6, 24, 10, 9, false)

  // Warm recessed entrance.
  b.rect(19, 23, 7, 11, N.wSh)
  b.rect(20, 24, 5, 10, N.skin)

  // Low architectural planter.
  b.rect(3, 31, 8, 3, N.earth)
  b.ell(6, 29, 4, 3, N.pD)
  b.set(5, 27, N.pL)

  return b
}

const factories = {
  residence,
  signature: signatureTower,
  commercial,
  lowRise
}

export function modernBuilding(name) {
  if (cache.has(name)) return cache.get(name)

  const factory = factories[name]

  if (!factory) {
    throw new Error(`Unknown modern building: ${name}`)
  }

  const sprite = factory()
  cache.set(name, sprite)

  return sprite
}
