import { Buf, N, T } from './engine.js'

const cache = new Map()

function grain(x, y, seed) {
  const n = Math.sin(
    x * 12.9898 + y * 78.233 + seed * 31.7
  ) * 43758.5453

  return n - Math.floor(n)
}

// Restrained geological texture.
// Only modify existing rock and snow pixels.
function texture(b, seed) {
  for (let y = 0; y < b.h; y++) {
    for (let x = 0; x < b.w; x++) {
      const colour = b.get(x, y)

      if (colour === T) continue

      const value = grain(x, y, seed)

      if (colour === N.rock && value > 0.94) {
        b.set(x, y, N.rockL)
      }

      if (colour === N.sil && value > 0.96) {
        b.set(x, y, N.rock)
      }

      if (colour === N.cloud && value > 0.96) {
        b.set(x, y, N.star)
      }
    }
  }
}

// ============================================
// MATTERHORN
// ============================================

function matterhorn() {
  const b = new Buf(65, 72)

  // Distinctive steep, asymmetric silhouette.
  b.poly([
    [0, 71],
    [9, 56],
    [16, 49],
    [21, 31],
    [28, 18],
    [34, 3],
    [39, 13],
    [43, 30],
    [51, 42],
    [55, 59],
    [64, 71]
  ], N.sil)

  // Moonlit western rock face.
  b.poly([
    [0, 71],
    [16, 49],
    [21, 31],
    [34, 3],
    [31, 29],
    [37, 44],
    [26, 71]
  ], N.rock)

  // Angular secondary rock face.
  b.poly([
    [34, 3],
    [39, 13],
    [43, 30],
    [39, 42],
    [34, 30]
  ], N.rockL)

  // Exposed strata and fractured ridges.
  b.poly([
    [15, 52],
    [26, 29],
    [24, 49],
    [18, 61]
  ], N.rockL)

  b.poly([
    [34, 34],
    [44, 47],
    [49, 66],
    [33, 71]
  ], N.dusk)

  // Irregular snow along the summit.
  b.poly([
    [34, 3],
    [28, 18],
    [25, 28],
    [30, 22],
    [32, 30],
    [35, 19],
    [39, 24],
    [39, 13]
  ], N.cloud)

  // Narrow snow-filled gullies.
  b.poly([
    [26, 30],
    [29, 35],
    [24, 47],
    [20, 51],
    [24, 39]
  ], N.rockL)

  b.poly([
    [39, 31],
    [45, 43],
    [43, 51],
    [39, 40]
  ], N.cloud)

  // Thin ridge highlights.
  b.line(34, 3, 28, 18, N.star)
  b.line(28, 18, 21, 31, N.rockL)
  b.line(21, 31, 16, 49, N.rockL)

  // Natural fractures.
  b.line(28, 38, 23, 52, N.sil)
  b.line(23, 52, 25, 59, N.sil)

  b.line(41, 45, 47, 57, N.space)

  // Snow at the mountain base.
  b.poly([
    [0, 71], [11, 65],
    [23, 68], [34, 71]
  ], N.rockL)

  texture(b, 11)

  return b
}

// ============================================
// EVEREST
// ============================================

function everest() {
  const b = new Buf(116, 108)

  // Main massif and connected foothills.
  b.poly([
    [0, 107],
    [9, 94],
    [17, 90],
    [24, 74],
    [34, 65],
    [40, 48],
    [48, 40],
    [58, 17],
    [63, 13],
    [70, 27],
    [78, 35],
    [85, 51],
    [94, 56],
    [103, 76],
    [111, 89],
    [115, 107]
  ], N.sil)

  // Broad illuminated western face.
  b.poly([
    [0, 107],
    [17, 90],
    [34, 65],
    [48, 40],
    [58, 17],
    [63, 13],
    [57, 44],
    [65, 66],
    [50, 87],
    [43, 107]
  ], N.rock)

  // Dark eastern face.
  b.poly([
    [63, 13],
    [78, 35],
    [85, 51],
    [103, 76],
    [115, 107],
    [79, 107],
    [73, 69],
    [65, 44]
  ], N.dusk)

  // Main summit snow field.
  b.poly([
    [63, 13],
    [58, 17],
    [48, 40],
    [40, 48],
    [35, 63],
    [43, 58],
    [48, 49],
    [53, 52],
    [57, 39],
    [62, 47],
    [65, 35],
    [72, 43],
    [78, 35],
    [70, 27]
  ], N.cloud)

  // Bright ridge along the summit.
  b.poly([
    [63, 13],
    [58, 17],
    [48, 40],
    [44, 47],
    [52, 44],
    [57, 30]
  ], N.star)

  // Shaded snow fields.
  b.poly([
    [63, 17],
    [70, 27],
    [78, 35],
    [71, 39],
    [65, 31],
    [61, 35]
  ], N.rockL)

  // Glacier extending towards the lower slopes.
  b.poly([
    [54, 48],
    [60, 53],
    [65, 64],
    [61, 76],
    [64, 87],
    [56, 98],
    [39, 104],
    [43, 93],
    [51, 83],
    [49, 72]
  ], N.rockL)

  b.poly([
    [55, 52],
    [60, 64],
    [55, 78],
    [58, 86],
    [49, 97],
    [44, 100],
    [49, 88],
    [53, 79],
    [52, 69]
  ], N.cloud)

  // Blue ice channels.
  b.poly([
    [59, 64],
    [62, 70],
    [58, 80],
    [61, 87],
    [55, 92],
    [54, 83]
  ], N.oD)

  // Irregular glacier crevasses.
  for (const [x, y] of [
    [54, 61],
    [55, 69],
    [52, 78],
    [56, 85],
    [49, 94]
  ]) {
    b.line(x - 3, y, x + 2, y + 1, N.sil)
    b.line(x - 2, y + 1, x + 1, y + 2, N.cloud)
  }

  // Jagged secondary ridge on the eastern face.
  b.poly([
    [75, 39],
    [85, 51],
    [94, 56],
    [103, 76],
    [91, 72],
    [84, 61],
    [78, 58]
  ], N.rock)

  b.poly([
    [78, 40],
    [85, 51],
    [94, 56],
    [98, 66],
    [88, 60],
    [83, 54],
    [79, 55]
  ], N.rockL)

  // Snow-filled rock gullies.
  b.poly([
    [73, 52],
    [79, 63],
    [81, 78],
    [76, 73],
    [72, 62]
  ], N.cloud)

  // Exposed lower rock formations.
  b.poly([
    [11, 96],
    [25, 79],
    [30, 70],
    [27, 95],
    [18, 107]
  ], N.rockL)

  b.poly([
    [83, 78],
    [94, 85],
    [103, 101],
    [92, 107],
    [85, 96]
  ], N.rock)

  // Restrained fractures and rock texture.
  b.line(34, 70, 26, 92, N.sil)
  b.line(40, 64, 37, 79, N.rockL)
  b.line(80, 76, 86, 94, N.space)
  b.line(97, 83, 102, 96, N.rockL)

  // Uneven snow-covered base.
  b.poly([
    [0, 107],
    [15, 103],
    [26, 105],
    [39, 101],
    [52, 107]
  ], N.rockL)

  texture(b, 23)

  return b
}

// ============================================
// KILIMANJARO
// ============================================

function kilimanjaro() {
  const b = new Buf(94, 58)

  // Broad volcanic massif.
  b.poly([
    [0, 57],
    [12, 49],
    [23, 36],
    [34, 21],
    [43, 12],
    [60, 10],
    [70, 17],
    [76, 30],
    [85, 44],
    [93, 57]
  ], N.sil)

  // Broad volcanic western slope.
  b.poly([
    [0, 57],
    [23, 36],
    [43, 12],
    [53, 11],
    [47, 31],
    [38, 57]
  ], N.rock)

  // Shadowed eastern slope.
  b.poly([
    [60, 10],
    [70, 17],
    [76, 30],
    [93, 57],
    [65, 57],
    [59, 36]
  ], N.dusk)

  // Flattened summit and irregular ice fields.
  b.poly([
    [43, 12],
    [60, 10],
    [70, 17],
    [73, 24],
    [66, 20],
    [61, 24],
    [54, 18],
    [48, 22],
    [40, 19]
  ], N.cloud)

  // Summit ice highlights.
  b.line(43, 12, 60, 10, N.star)
  b.line(45, 13, 54, 13, N.star)

  // Broken glacier remnants.
  b.poly([
    [43, 22],
    [49, 21],
    [47, 31],
    [43, 36],
    [41, 31]
  ], N.rockL)

  b.poly([
    [62, 24],
    [67, 23],
    [72, 33],
    [66, 30]
  ], N.cloud)

  // Layered volcanic strata.
  b.line(23, 36, 38, 33, N.rockL)
  b.line(17, 44, 40, 40, N.sil)
  b.line(12, 50, 35, 48, N.earth)

  b.line(69, 36, 80, 45, N.rock)
  b.line(65, 44, 84, 52, N.rock)

  // Volcanic foothills.
  b.poly([
    [0, 57],
    [10, 48],
    [17, 46],
    [27, 57]
  ], N.earth)

  b.poly([
    [69, 57],
    [80, 49],
    [93, 57]
  ], N.rock)

  texture(b, 37)

  return b
}

const factories = {
  matterhorn,
  everest,
  kilimanjaro
}

export function iconicMountain(name) {
  const factory = factories[name]

  if (!factory) {
    throw new Error(`Unknown mountain: ${name}`)
  }

  // Cache only the original, immutable mountain artwork.
  if (!cache.has(name)) {
    cache.set(name, factory())
  }

  const original = cache.get(name)

  // Each rendered frame receives a fresh pixel buffer.
  // Character, rope and particle effects must never
  // modify the cached mountain artwork.
  const sprite = new Buf(original.w, original.h)
  sprite.d.set(original.d)

  return sprite
}


// Extend the mountain foundation to meet the curved terrain.
// Preserve the original mountain artwork and climbing coordinates.
export function groundedMountain(mountain, radius = 262) {
  const centre = mountain.w / 2
  const padding = 10

  const result = new Buf(
    mountain.w,
    mountain.h + padding
  )

  result.d.set(mountain.d)

  for (let x = 0; x < mountain.w; x++) {
    const dx = x - centre

    const curvature = radius - Math.sqrt(
      Math.max(0, radius * radius - dx * dx)
    )

    const depth = Math.ceil(curvature) + 2

    // Locate the lowest existing mountain pixel.
    let bottom = mountain.h - 1

    while (
      bottom >= 0 &&
      mountain.get(x, bottom) === T
    ) {
      bottom--
    }

    if (bottom < 0) continue

    const rock = mountain.get(x, bottom)

    // Extend the existing rock face naturally.
    for (
      let y = bottom + 1;
      y <= mountain.h - 1 + depth;
      y++
    ) {
      result.set(
        x,
        y,
        (x * 17 + y * 13) % 19 === 0
          ? N.rockL
          : rock
      )
    }
  }

  return result
}
