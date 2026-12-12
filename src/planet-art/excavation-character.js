import { Buf, N, T } from './engine.js'

const cache = new Map()

export function excavationCharacter(tool, frame = 0) {
  const phase = Math.floor(frame) % 6
  const key = `${tool}:${phase}`

  if (cache.has(key)) return cache.get(key)

  const b = new Buf(28, 18)

  // Grounded kneeling posture.
  b.poly([
    [7, 11], [11, 12], [10, 15],
    [6, 16], [3, 16], [4, 14]
  ], N.sil)

  b.rect(3, 15, 5, 2, N.space)
  b.line(4, 15, 7, 15, N.rockL)

  // Forward bent knee.
  b.poly([
    [10, 11], [14, 13],
    [13, 16], [9, 16]
  ], N.rock)

  b.rect(10, 15, 5, 2, N.space)

  // Olive jacket and leaning torso.
  b.poly([
    [7, 6], [12, 7],
    [15, 11], [11, 14],
    [6, 12]
  ], N.pD)

  b.poly([
    [9, 7], [12, 8],
    [13, 11], [9, 12]
  ], N.pL)

  // Small backpack.
  b.ell(5, 9, 3, 4, N.wSh)
  b.rect(3, 7, 4, 5, N.earth)
  b.rect(4, 9, 3, 2, N.skin)
  b.set(5, 8, N.flame)

  // Backpack strap.
  b.line(8, 7, 9, 11, N.earth)

  // Compact head with brown hair.
  b.ell(12, 4, 4, 4, N.wSh)
  b.ell(13, 5, 3, 3, N.skin)
  b.ell(11, 3, 3, 3, N.earth)
  b.line(10, 1, 13, 1, N.wSh)

  b.set(15, 4, N.space)
  b.set(16, 5, N.skin)
  b.set(14, 7, N.earth)

  if (tool === 'shovel') {
    // Lift, scoop and throw sequence.
    const hands = [
      [17, 7],
      [18, 9],
      [19, 11],
      [18, 10],
      [16, 7],
      [14, 5]
    ]

    const tips = [
      [23, 12],
      [24, 15],
      [25, 16],
      [24, 13],
      [22, 7],
      [20, 2]
    ]

    const [hx, hy] = hands[phase]
    const [tx, ty] = tips[phase]

    // Both arms follow the tool handle.
    b.line(12, 9, hx, hy, N.pD)
    b.line(13, 9, hx, hy, N.pL)
    b.line(10, 10, hx - 2, hy + 1, N.pD)

    // Wooden shovel handle.
    b.line(hx - 2, hy - 2, tx, ty, N.earth)
    b.line(hx - 1, hy - 2, tx, ty, N.skin)

    // Hands remain attached to the shaft.
    b.rect(hx - 2, hy, 2, 2, N.skin)
    b.rect(hx, hy, 2, 2, N.skin)

    // Metallic shovel blade.
    b.poly([
      [tx - 2, ty - 1],
      [tx + 1, ty - 2],
      [tx + 2, ty + 1],
      [tx, ty + 2]
    ], N.rockL)

    b.set(tx, ty, N.cloud)

    // Sand held in the shovel.
    if (phase === 3 || phase === 4) {
      b.set(tx - 1, ty - 2, N.dune)
      b.set(tx, ty - 2, N.skin)
    }

  } else {
    // Delicate archaeological brush strokes.
    const sweep = [0, 1, 2, 3, 2, 1][phase]

    const hx = 17 + sweep
    const hy = 12 + phase % 2

    b.line(12, 9, hx, hy, N.pD)
    b.line(13, 9, hx, hy, N.pL)

    b.rect(hx, hy, 2, 2, N.skin)

    // Other hand supports the character.
    b.line(10, 10, 15, 15, N.pD)
    b.rect(14, 15, 3, 2, N.skin)

    // Wooden brush handle and metal ferrule.
    b.line(hx + 1, hy, hx + 4, hy + 2, N.earth)
    b.set(hx + 4, hy + 2, N.rockL)

    // Individual brush bristles.
    b.rect(hx + 4, hy + 2, 3, 2, N.flame)
    b.set(hx + 6, hy + 3, N.core)
  }

  cache.set(key, b)

  return b
}

export function paintExcavationCharacter(
  target,
  tool,
  frame,
  centreX,
  groundY
) {
  const sprite = excavationCharacter(tool, frame)

  // Anchor to the character's body, not the extended tool.
  const ox = Math.round(centreX - 10)
  const oy = Math.round(groundY - 16)

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const colour = sprite.d[y * sprite.w + x]

      if (colour !== T) {
        target.set(ox + x, oy + y, colour)
      }
    }
  }
}

export function paintExcavationSand(
  target,
  tool,
  progress,
  x,
  groundY
) {
  const count = tool === 'shovel' ? 14 : 7

  for (let i = 0; i < count; i++) {
    const age = (progress * 6 + i / count) % 1

    const distance = tool === 'shovel'
      ? 8 + age * 17
      : 3 + age * 9

    const height = Math.sin(age * Math.PI) *
      (tool === 'shovel' ? 12 : 4)

    target.set(
      Math.round(x - distance),
      Math.round(groundY - height),
      i % 3 === 0 ? N.skin :
      i % 3 === 1 ? N.dune : N.earth
    )
  }
}
