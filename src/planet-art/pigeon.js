import { Buf, N } from './engine.js'

const cache = new Map()

export function pigeonSprite(frame = 0, flying = true) {
  const phase = Math.floor(frame) % 6
  const key = `${flying}:${phase}`

  if (cache.has(key)) return cache.get(key)

  const b = new Buf(23, 19)

  if (flying) {
    // Six articulated wing positions.
    const wings = [
      [[12,9],[7,1],[2,0],[4,6],[9,12]],
      [[12,9],[5,3],[0,5],[5,9],[9,12]],
      [[12,9],[3,7],[0,10],[6,12],[10,13]],
      [[12,9],[5,14],[2,18],[9,16],[13,12]],
      [[12,9],[7,12],[3,15],[9,14],[13,11]],
      [[12,9],[5,5],[1,3],[5,9],[10,12]]
    ]

    // Far wing.
    b.poly(
      wings[(phase + 1) % 6],
      N.sil
    )

    // Tapered tail feathers.
    b.poly([
      [10,10],[3,11],[0,14],
      [5,15],[12,12]
    ], N.rock)

    b.line(1,14,7,12,N.sil)
    b.line(3,15,9,12,N.rockL)

    // Streamlined body.
    b.ell(12,10,7,4,N.sil)
    b.ell(12,9,6,3,N.rockL)
    b.ell(13,11,5,2,N.cloud)

    // Near wing.
    const wing = wings[phase]

    b.poly(wing,N.rockL)

    // Layered primary feathers.
    for (let i = 1; i < wing.length - 1; i++) {
      const [x,y] = wing[i]

      b.line(x,y,11,10,N.rock)
    }

    // Characteristic dark wing bands.
    const [wx,wy] = wing[2]

    b.line(
      wx + 2,
      wy,
      9,
      9,
      N.sil
    )

    b.line(
      wx + 4,
      wy + 1,
      11,
      10,
      N.dusk
    )

    // Iridescent neck.
    b.ell(17,8,3,4,N.dusk)
    b.ell(17,9,2,2,N.pD)
    b.set(16,8,N.pL)
    b.set(17,7,N.oM)

    // Rounded head.
    b.ell(18,6,3,3,N.sil)
    b.ell(18,5,2,2,N.rockL)

    // Eye.
    b.set(19,5,N.flame)
    b.set(20,5,N.space)

    // Beak and pale cere.
    b.set(21,6,N.core)
    b.set(22,6,N.earth)

    // Feet tucked beneath the body.
    b.set(14,13,N.tent)
    b.set(15,13,N.wSh)

  } else {
    const bob = [0,1,2,1,0,-1][phase]
    const step = phase % 2

    // Tail resting behind the body.
    b.poly([
      [9,10],[2,11],[1,14],
      [7,14],[12,12]
    ],N.sil)

    // Rounded breast and body.
    b.ell(11,11,7,5,N.sil)
    b.ell(11,10,6,4,N.rockL)
    b.ell(14,12,4,3,N.cloud)

    // Folded wing.
    b.ell(9,11,5,3,N.rock)

    b.line(5,10,10,14,N.sil)
    b.line(8,9,13,13,N.dusk)
    b.line(6,9,10,11,N.cloud)

    // Neck moves naturally during walking.
    b.ell(15+bob,7,3,5,N.dusk)
    b.ell(15+bob,8,2,3,N.pD)

    b.set(14+bob,7,N.pL)
    b.set(16+bob,6,N.oM)

    // Head.
    b.ell(16+bob,4,4,3,N.sil)
    b.ell(16+bob,3,3,2,N.rockL)

    b.set(18+bob,4,N.flame)
    b.set(19+bob,4,N.space)

    b.set(20+bob,5,N.core)
    b.set(21+bob,5,N.earth)

    // Alternating pink feet.
    b.line(10,14,9+step*2,17,N.tent)
    b.line(14,14,15-step*2,17,N.wSh)

    b.line(8+step*2,17,12+step*2,17,N.tent)
    b.line(13-step*2,17,17-step*2,17,N.tent)
  }

  cache.set(key,b)

  return b
}
