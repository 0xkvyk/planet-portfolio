import { Buf, N } from './engine.js'

const cache = new Map()

function ornamentalTree(frame) {
  const b = new Buf(24, 30)

  // Low concrete planter.
  b.poly([
    [3, 24],
    [21, 24],
    [19, 29],
    [5, 29]
  ], N.sil)

  b.rect(3, 24, 19, 2, N.rockL)
  b.rect(6, 26, 12, 2, N.earth)

  // Tree trunk and natural branching.
  b.rect(11, 13, 3, 12, N.earth)
  b.line(11, 15, 7, 9, N.wSh)
  b.line(13, 16, 17, 10, N.earth)
  b.line(12, 17, 12, 23, N.skin)

  // Layered ornamental foliage.
  b.ell(12, 10, 10, 9, N.pD)
  b.ell(7, 10, 6, 6, N.pD)
  b.ell(17, 9, 6, 6, N.pD)

  b.ell(10, 6, 7, 5, N.pL)
  b.ell(5, 8, 3, 3, N.pL)
  b.ell(17, 6, 4, 4, N.pL)

  // Muted shadow clusters.
  b.ell(16, 13, 5, 4, N.pD)
  b.ell(8, 15, 5, 3, N.pD)

  // Sparse leaf highlights.
  for (const [x, y] of [
    [6, 5], [10, 3], [14, 4],
    [18, 7], [3, 9], [12, 9]
  ]) {
    b.set(x, y, N.pL)
  }

  // Very subtle movement at the foliage edge.
  const sway = [0, 1, 2, 1][frame % 4]

  // Small leaf clusters respond to the breeze.
  b.set(21 + Math.min(1, sway), 7, N.pD)
  b.set(20 + sway, 8, N.pL)
  b.set(19 + sway, 9, N.pD)

  // Moving highlights across the outer foliage.
  b.set(5 + sway, 6, N.pL)
  b.set(17 + sway, 5, N.pL)

  // Alternate the edge highlights without
  // moving the trunk or concrete planter.
  if (frame % 4 >= 2) {
    b.set(21, 8, N.pL)
    b.set(3, 12, N.pL)
  } else {
    b.set(21, 8, N.pD)
    b.set(3, 12, N.pD)
  }

  // Small ornamental plants around the trunk.
  b.set(7, 23, N.pL)
  b.set(9, 22, N.pD)
  b.set(17, 23, N.pL)

  return b
}

function gardenBench() {
  const b = new Buf(20, 13)

  // Dark metal supports.
  b.rect(3, 5, 2, 8, N.sil)
  b.rect(15, 5, 2, 8, N.sil)

  // Wooden backrest.
  b.rect(2, 2, 16, 2, N.earth)
  b.rect(2, 5, 16, 2, N.earth)

  b.line(3, 2, 17, 2, N.skin)
  b.line(3, 5, 17, 5, N.skin)

  // Timber seat.
  b.poly([
    [2, 7],
    [18, 7],
    [19, 9],
    [1, 9]
  ], N.wSh)

  b.line(2, 7, 18, 7, N.skin)
  b.line(1, 9, 19, 9, N.earth)

  // Metal armrests.
  b.line(2, 6, 2, 10, N.rockL)
  b.line(17, 6, 17, 10, N.rockL)

  return b
}

function modernFountain(frame) {
  const b = new Buf(30, 23)

  // Circular stone foundation.
  b.ell(15, 19, 14, 3, N.sil)
  b.ell(15, 17, 13, 4, N.rockL)
  b.rect(3, 17, 25, 3, N.rock)

  // Recessed circular water basin.
  b.ell(15, 15, 13, 5, N.cloud)
  b.ell(15, 15, 11, 4, N.oD)
  b.ell(15, 15, 9, 3, N.oM)

  // Central minimalist stone pedestal.
  b.rect(13, 9, 5, 7, N.rock)
  b.rect(13, 9, 2, 7, N.rockL)
  b.ell(15, 9, 3, 2, N.cloud)

  // Small central water jet.
  b.line(15, 8, 15, 2, N.oL)
  b.line(16, 7, 16, 3, N.star)

  // Falling water follows curved trajectories.
  for (let i = 0; i < 5; i++) {
    const age = ((frame + i * 2) % 10) / 10

    const distance = age * 9
    const height = Math.sin(age * Math.PI) * 7

    const y = Math.round(7 - height + age * 8)

    b.set(
      Math.round(15 - distance),
      y,
      N.oL
    )

    b.set(
      Math.round(15 + distance),
      y + 1,
      N.cloud
    )
  }

  // Restrained expanding ripples.
  const ripple = 2 + frame % 7

  b.set(15 - ripple, 15, N.oL)
  b.set(15 + ripple, 15, N.oL)

  b.set(10 + frame % 5, 17, N.cloud)

  // Stone rim highlights.
  b.line(5, 18, 24, 18, N.rockL)
  b.set(4, 16, N.star)

  return b
}

function gardenPlanter() {
  const b = new Buf(22, 12)

  // Contemporary concrete container.
  b.poly([
    [1, 6],
    [21, 6],
    [19, 11],
    [3, 11]
  ], N.rock)

  b.rect(1, 6, 21, 2, N.rockL)
  b.rect(3, 7, 17, 1, N.earth)

  // Low ornamental shrubs.
  for (const x of [5, 10, 16]) {
    b.ell(x, 5, 4, 4, N.pD)
    b.ell(x - 1, 3, 3, 2, N.pL)
  }

  // Sparse flowers rather than excessive decoration.
  b.set(5, 2, N.core)
  b.set(12, 3, N.skin)
  b.set(17, 2, N.flame)

  return b
}

function gardenLight() {
  const b = new Buf(5, 11)

  // Compact architectural bollard.
  b.rect(1, 3, 3, 8, N.sil)
  b.rect(1, 2, 3, 2, N.earth)

  b.rect(1, 3, 3, 2, N.flame)
  b.set(2, 3, N.core)

  b.rect(1, 5, 1, 5, N.rockL)
  b.rect(0, 10, 5, 1, N.rock)

  return b
}

const factories = {
  tree: ornamentalTree,
  bench: gardenBench,
  fountain: modernFountain,
  planter: gardenPlanter,
  light: gardenLight
}

export function gardenObject(name, frame = 0) {
  const phase = Math.floor(frame) % 20
  const key = `${name}:${phase}`

  if (cache.has(key)) {
    return cache.get(key)
  }

  const factory = factories[name]

  if (!factory) {
    throw new Error(`Unknown garden object: ${name}`)
  }

  const sprite = factory(phase)

  cache.set(key, sprite)

  return sprite
}
