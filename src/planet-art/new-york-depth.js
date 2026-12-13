import { Buf, N } from './engine.js'

const cache = new Map()

// Deterministic architectural variation.
// Buildings remain consistent between frames.
function variation(seed, value) {
  const n = Math.sin(seed * 127.1 + value * 311.7)
    * 43758.5453

  return n - Math.floor(n)
}

export const distantSkyline = [
  { angle: 2,  width: 23, height: 82, seed: 1 },
  { angle: 7,  width: 27, height: 115, seed: 2 },
  { angle: 13, width: 22, height: 91, seed: 3 },
  { angle: 18, width: 30, height: 104, seed: 4 },
  { angle: 23, width: 19, height: 68, seed: 5 },
  { angle: 28, width: 27, height: 94, seed: 6 },
  { angle: 34, width: 24, height: 110, seed: 7 },
  { angle: 39, width: 30, height: 87, seed: 8 },
  { angle: 45, width: 21, height: 118, seed: 9 },
  { angle: 50, width: 29, height: 99, seed: 10 },
  { angle: 56, width: 23, height: 125, seed: 11 },
  { angle: 61, width: 28, height: 106, seed: 12 },
  { angle: 67, width: 20, height: 82, seed: 13 },
  { angle: 73, width: 25, height: 96, seed: 14 },
  { angle: 79, width: 24, height: 74, seed: 15 },
  { angle: 85, width: 18, height: 58, seed: 16 },
]

export const middleSkyline = [
  { angle: 5,  width: 19, height: 67, seed: 21 },
  { angle: 11, width: 22, height: 84, seed: 22 },
  { angle: 17, width: 22, height: 73, seed: 23 },
  { angle: 31, width: 25, height: 65, seed: 24 },
  { angle: 38, width: 23, height: 82, seed: 25 },
  { angle: 44, width: 23, height: 96, seed: 26 },
  { angle: 49, width: 21, height: 67, seed: 27 },
  { angle: 55, width: 23, height: 91, seed: 28 },
  { angle: 61, width: 27, height: 76, seed: 29 },
  { angle: 68, width: 22, height: 91, seed: 30 },
  { angle: 77, width: 25, height: 68, seed: 31 },
  { angle: 86, width: 19, height: 43, seed: 32 },
]

export function depthBuilding(
  specification,
  layer,
  frame = 0
) {
  const { width: w, height: h, seed } = specification

  const distant = layer === 'distant'
  const phase = Math.floor(frame) % 8
  const key = `${seed}:${layer}:${phase}`

  if (cache.has(key)) return cache.get(key)

  const b = new Buf(w, h)

  const front = distant ? N.dusk : N.sil
  const side = distant ? N.space : N.dusk
  const edge = distant ? N.sil : N.rock

  const setback = 3 + seed % 5
  const top = 12 + seed % 8

  const sideWidth = Math.max(
    3,
    Math.floor(w * 0.25)
  )

  // Main architectural mass.
  b.rect(1, top, w - 2, h - top, front)

  // Side façade creates dimensional shading.
  b.rect(
    w - sideWidth - 1,
    top,
    sideWidth,
    h - top,
    side
  )

  // Rooftop architectural variation.
  if (seed % 4 === 0) {
    // Stepped Art Deco crown.
    b.rect(
      setback,
      top - 7,
      w - setback * 2,
      9,
      front
    )

    b.rect(
      Math.floor(w / 2) - 3,
      top - 11,
      6,
      6,
      edge
    )

  } else if (seed % 4 === 1) {
    // Narrow skyscraper spire.
    b.poly([
      [3, top],
      [Math.floor(w / 2), 2],
      [w - 4, top]
    ], front)

    b.line(
      Math.floor(w / 2), 0,
      Math.floor(w / 2), 10,
      edge
    )

  } else if (seed % 4 === 2) {
    // Modern asymmetric roof.
    b.poly([
      [1, top],
      [w - 2, top - 7],
      [w - 2, top]
    ], front)

  } else {
    // Rooftop mechanical floor.
    b.rect(
      4,
      top - 5,
      w - 8,
      6,
      edge
    )

    b.rect(
      Math.floor(w / 2) - 2,
      top - 9,
      4,
      5,
      front
    )
  }

  // Facade columns.
  for (let x = 3; x < w - 2; x += 5) {
    b.line(x, top + 2, x, h - 2, edge)
  }

  // Horizontal architectural divisions.
  for (let y = top + 5; y < h - 3; y += 8) {
    b.line(1, y, w - 2, y, side)
  }

  // Distant windows remain deliberately subdued.
  const spacingX = distant ? 4 : 5
  const spacingY = distant ? 5 : 6

  for (let y = top + 3; y < h - 3; y += spacingY) {
    for (let x = 3; x < w - 4; x += spacingX) {

      const value = variation(seed, x * 13 + y)

      if (value < 0.35) continue

      const on = value > 0.65

      const flicker =
        value > 0.92 && phase === 5

      let colour

      if (distant) {
        colour = on && !flicker
          ? N.rockL
          : N.sil
      } else {
        colour = on && !flicker
          ? N.skin
          : N.dusk
      }

      b.rect(
        x, y,
        distant ? 1 : 2,
        2,
        colour
      )

      if (!distant && value > 0.87) {
        b.set(x, y, N.flame)
      }
    }
  }

  // Occasional rooftop antenna light.
  if (seed % 3 === 0) {
    const x = Math.floor(w / 2)

    b.line(x, 1, x, top - 3, edge)

    if (phase < 5) {
      b.set(x, 1, distant ? N.skin : N.fire)
    }
  }

  // Stronger edge detail in the middle ground.
  if (!distant) {
    b.line(2, top, 2, h - 2, N.rockL)

    for (let y = top + 12; y < h; y += 18) {
      b.line(2, y, w - 2, y, N.rock)
    }
  }

  cache.set(key, b)

  return b
}
