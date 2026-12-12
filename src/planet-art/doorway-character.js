import { Buf, N } from './engine.js'

const colours = {
  h: N.earth,
  b: N.wSh,
  a: N.skin,
  c: N.core,
  g: N.pD,
  l: N.pL,
  d: N.sil,
  k: N.space,
  y: N.flame,
  r: N.rockL,
}

// Rear-facing character, including the backpack.
const rear = [
  '..............',
  '.....hhhh.....',
  '....hhhhhh....',
  '...hhbbhhhh...',
  '...hhhhhhhh...',
  '...hhhhhhhh...',
  '....hhhhhh....',
  '.....aaaa.....',
  '...gggggggg...',
  '..ggbbbbbbgg..',
  '..glbyyyyb lg..'.replace(' ', ''),
  '..glbbbbbb lg..'.replace(' ', ''),
  '...gbbbbbbg...',
  '....dddddd....',
  '....dd..dd....',
  '....dd..dd....',
  '...kkk..kkk...',
  '..............',
]

// Front-facing character with the same proportions.
const front = [
  '..............',
  '.....hhhh.....',
  '....hhhhhh....',
  '...hhbbhhhh...',
  '...haaaaaah...',
  '...hak a kah...'.replaceAll(' ', ''),
  '....aaaaaa....',
  '.....acca.....',
  '...gggggggg...',
  '..gglcllglgg..',
  '..gglcllglgg..',
  '..agggggggga..',
  '...gggggggg...',
  '....dddddd....',
  '....dd..dd....',
  '....dd..dd....',
  '...kkk..kkk...',
  '..............',
]

export function doorwayCharacter(facing, phase, reaching = false) {
  const rows = [...(facing === 'rear' ? rear : front)]
  const step = phase % 4

  // Alternating footsteps without changing body proportions.
  const feet = [
    ['....dd..dd....', '....dd..dd....', '...kkk..kkk...'],
    ['....dd..dd....', '....dd..kk....', '...kkk........'],
    ['....dd..dd....', '....dd..dd....', '...kkk..kkk...'],
    ['....dd..dd....', '....kk..dd....', '........kkk...'],
  ]

  for (let y = 0; y < 3; y++) {
    rows[14 + y] = feet[step][y]
  }

  const b = new Buf(14, 18)

  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const colour = colours[row[x]]
      if (colour !== undefined) b.set(x, y, colour)
    }
  })

  // Reaching towards the door handle.
  if (reaching) {
    b.line(10, 9, 12, 7, N.pD)
    b.line(11, 9, 13, 7, N.pL)
    b.set(13, 6, N.skin)
  }

  return b
}
