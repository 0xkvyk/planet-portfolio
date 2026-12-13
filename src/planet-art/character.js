import { Buf, N } from './engine.js'

const colours = {
  k: N.space,
  h: N.earth,
  b: N.wSh,
  a: N.skin,
  c: N.core,
  g: N.pD,
  l: N.pL,
  d: N.sil,
  r: N.rockL,
  o: N.tent,
  y: N.flame,
}

function drawPixels(rows, width, height) {
  const sprite = new Buf(width, height)

  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const colour = colours[row[x]]
      if (colour !== undefined) {
        sprite.set(x, y, colour)
      }
    }
  })

  return sprite
}

// Compact character with rounded hair, a small face,
// an olive jacket and a miniature backpack.
const standing = [
  '..............',
  '.....hhhh.....',
  '....hhhhhh....',
  '...hhbbhhhh...',
  '...hhaaaaah...',
  '...haaaakaa...',
  '....aaaaaa....',
  '.....acca.....',
  '...bbgggg.....',
  '..bybgllgg....',
  '..bbbgllgga...',
  '..bbbgllga....',
  '...bbgggg.....',
  '....ddddd.....',
  '....dd.dd.....',
  '....dd.dd.....',
  '...kkk.kkk....',
  '..............',
]

// Four distinct walking poses.
// The head and torso retain their original dimensions.
const walkingLegs = [
  [
    '....ddddd.....',
    '...ddd.ddd....',
    '..ddd...ddd...',
    '..kkk...kkk...',
    '..............',
  ],
  [
    '....ddddd.....',
    '....dddd......',
    '...dd.dd......',
    '...kk.kkk.....',
    '..............',
  ],
  [
    '....ddddd.....',
    '....dd.dd.....',
    '....dd..dd....',
    '....kk..kkk...',
    '..............',
  ],
  [
    '....ddddd.....',
    '...ddd.dd.....',
    '..ddd..dd.....',
    '..kkk..kk.....',
    '..............',
  ],
]

function walkingSprite(phase, moving) {
  const rows = [...standing]

  if (moving) {
    const legs = walkingLegs[phase % 4]

    for (let i = 0; i < legs.length; i++) {
      rows[13 + i] = legs[i]
    }

    // Small alternating arm movements.
    if (phase % 2 === 0) {
      rows[10] = '..bbbgllgga...'
      rows[11] = '..bbbgllg.a...'
    } else {
      rows[10] = '..bbagllgg....'
      rows[11] = '..bbagllgg....'
    }
  } else if (phase % 24 >= 22) {
    // Brief blink while standing.
    rows[5] = '...haaaaaaa...'
  }

  return drawPixels(rows, 14, 18)
}

// Horizontal swimming posture using the same hair,
// clothing, head size and colour palette.
function swimmingSprite(phase, moving) {
  const rows = [
    '.......................',
    '.............hhhh......',
    '............hhhhhh.....',
    '...........hhbbhhhh....',
    '...........hhaaaaah....',
    '......bbbb..aaaakaa....',
    '.....bybbgggaaaaaa.....',
    '..ddd.bbggllgacca......',
    '.kdddggggllgggg........',
    '..ddddgggggggaa........',
    '....ddggggggg.a........',
    '.......................',
    '.......................',
  ]

  if (moving) {
    switch (phase % 4) {
      case 0:
        rows[10] = '...dddggggggaaa........'
        rows[11] = '..kk........aa.........'
        break

      case 1:
        rows[7] = '..ddd.bbggllgaccaaaa...'
        rows[8] = '.kdddggggllgggg...aa...'
        break

      case 2:
        rows[9] = '..ddddggggggga.........'
        rows[10] = '....ddggggggga.........'
        rows[11] = '............aa.........'
        break

      case 3:
        rows[6] = '.....bybbgggaaaaaaaa...'
        rows[7] = '..ddd.bbggllgacca......'
        rows[8] = '.kdddggggllgggg........'
        break
    }
  }

  return drawPixels(rows, 23, 13)
}

const cache = new Map()

export function characterSprite(wet, moving, frame) {
  const phase = moving
    ? Math.floor(frame) % 4
    : wet ? 0 : Math.floor(frame) % 24

  const key = `${wet}:${moving}:${phase}`

  if (cache.has(key)) return cache.get(key)

  const sprite = wet
    ? swimmingSprite(phase, moving)
    : walkingSprite(phase, moving)

  cache.set(key, sprite)
  return sprite
}


// Dedicated jumping poses preserve the original character identity.

const jumpPoses = {
  anticipation: [
    '..............',
    '..............',
    '.....hhhh.....',
    '....hhhhhh....',
    '...hhbbhhhh...',
    '...hhaaaaah...',
    '...haaaakaa...',
    '....aaaaaa....',
    '.....acca.....',
    '...bbgggg.....',
    '..bybgllgg....',
    '..bbbgllgga...',
    '...bbgggg.a...',
    '....ddddd.....',
    '...ddddddd....',
    '..ddd...ddd...',
    '..kkk...kkk...',
    '..............',
  ],

  takeoff: [
    '..............',
    '.....hhhh.....',
    '....hhhhhh....',
    '...hhbbhhhh...',
    '...hhaaaaah.a.',
    '...haaaakaa.a.',
    '....aaaaaa.a..',
    '.....acca.a...',
    '...bbgggga....',
    '..bybgllgg....',
    '..bbbgllgg....',
    '...bbgggg.....',
    '....ddddd.....',
    '....dd.dd.....',
    '...dd...dd....',
    '..ddd...ddd...',
    '..kk....kkk...',
    '..............',
  ],

  airborne: [
    '..............',
    '.....hhhh.....',
    '....hhhhhh....',
    '...hhbbhhhh...',
    '...hhaaaaah...',
    '...haaaakaa...',
    '....aaaaaa....',
    '.....acca.....',
    '..abbggggaa...',
    '.a.bybgllgg.a.',
    '...bbgllgg....',
    '...bbgggg.....',
    '....ddddd.....',
    '...ddd.ddd....',
    '..ddd...ddd...',
    '..kk.....kk...',
    '..............',
    '..............',
  ],

  preparing: [
    '..............',
    '.....hhhh.....',
    '....hhhhhh....',
    '...hhbbhhhh...',
    '...hhaaaaah...',
    '...haaaakaa...',
    '....aaaaaa....',
    '.....acca.....',
    '...bbgggg.....',
    '..bybgllgga...',
    '..bbbgllgdd...',
    '...bbgggddd...',
    '...dddddadd...',
    '...ddddddd....',
    '....dd.kkk....',
    '...kkk........',
    '..............',
    '..............',
  ],

  cannonball: [
    '..............',
    '.....hhhh.....',
    '....hhhhhh....',
    '...hhbbhhhh...',
    '...hhaaaaah...',
    '...haaaakaa...',
    '....aaaaaa....',
    '.....acca.....',
    '...bbggdd.....',
    '..bybgdddd....',
    '..bbbdddddd...',
    '...bbaadddd...',
    '...baaaaadd...',
    '....ddddddd...',
    '.....dd.kkk...',
    '....kkk.......',
    '..............',
    '..............',
  ],

  recovery: [
    '..............',
    '.....hhhh.....',
    '....hhhhhh....',
    '...hhbbhhhh...',
    '...hhaaaaah...',
    '...haaaakaa...',
    '....aaaaaa....',
    '.....acca.....',
    '...bbgggg.a...',
    '..bybgllgga...',
    '..bbbgllgg....',
    '...bbgggdd....',
    '....ddddddd...',
    '....ddd..kk...',
    '...ddd........',
    '...kkk........',
    '..............',
    '..............',
  ],

  resurfacing: [
    '..............',
    '.....hhhh.....',
    '....hhhhhh....',
    '...hhbbhhhh...',
    '...hhaaaaah...',
    '...haaaakaa...',
    '....aaaaaa....',
    '.....acca.....',
    '..abbgggga....',
    '.a.bybgllgga..',
    '...bbgllgg....',
    '...bbgggg.....',
    '....ddddd.....',
    '....dd.dd.....',
    '...dd...dd....',
    '..kk.....kk...',
    '..............',
    '..............',
  ],
}

const jumpSpriteCache = new Map()

export function jumpingCharacterSprite(pose) {
  const selected = Object.hasOwn(jumpPoses, pose)
    ? pose
    : 'airborne'

  if (!jumpSpriteCache.has(selected)) {
    jumpSpriteCache.set(
      selected,
      drawPixels(jumpPoses[selected], 14, 18)
    )
  }

  return jumpSpriteCache.get(selected)
}
