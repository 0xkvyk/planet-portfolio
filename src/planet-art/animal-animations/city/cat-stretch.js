import { Buf, N } from '../../engine.js'

export const CAT_STRETCH_DURATION = 2800

const WIDTH = 18
const HEIGHT = 12

const colours = {
  k: N.space,
  o: N.fire,
  y: N.skin,
  i: N.star,
  c: N.core
}

// Original standing artwork.
const standing = [
  "...........k...k..",
  "..........kok.kok.",
  "..kk......koooook.",
  ".kook....kooyyook.",
  ".kkok....koikiiok.",
  "...kok...kooccook.",
  "...kok.kkkooccck..",
  "....kkkooyooook...",
  ".....kooyooocok...",
  ".....koooocook....",
  "......kkokkok.....",
  ".......kk..kk....."
]

// The forelegs begin extending while the
// hindquarters remain elevated.
const preparation = [
  "..................",
  "...........k...k..",
  "..kk......kok.kok.",
  ".kook.....koooook.",
  ".kkok....kooyyook.",
  "...kok...koikiiok.",
  "...kok.kkkooccook.",
  "....kkkooyooccck..",
  ".....kooyooook....",
  ".....koooockok....",
  "......kkok.kkok...",
  ".......kk...kk...."
]

// Shoulders lower and forepaws reach forward.
const extension = [
  "..................",
  "..kk..............",
  ".kook.............",
  ".kkok.......k..k..",
  "...kok.....kokkok.",
  "...kok.....koooook",
  "....kkk...kooyyook",
  ".....koookkoikiiok",
  ".....kooyoooccook.",
  ".....kooooccckk...",
  "......kkok..kook..",
  ".......kk....kkkk."
]

// Full feline stretch. Rear paws remain planted
// while the chest lowers towards the surface.
const stretched = [
  "..................",
  ".kk...............",
  ".kok..............",
  "..kok.............",
  "...kok.......k..k.",
  "....kok.....kokkok",
  ".....kkk....koooook",
  ".....koook.kooyyook",
  ".....kooyookoikiiok",
  ".....koooocccook..",
  "......kkok..kook..",
  ".......kk....kkkk."
]

// The tail tip relaxes while the cat holds
// its extended posture.
const relaxedStretch = [
  "..................",
  "..kk..............",
  ".kook.............",
  "..kkok............",
  "....kok......k..k.",
  "....kok.....kokkok",
  ".....kkk....koooook",
  ".....koook.kooyyook",
  ".....kooyookoikiiok",
  ".....koooocccook..",
  "......kkok..kook..",
  ".......kk....kkkk."
]

const keyPoses = [
  { time: 0, rows: standing },
  { time: 300, rows: preparation },
  { time: 600, rows: extension },
  { time: 900, rows: stretched },
  { time: 1250, rows: relaxedStretch },
  { time: 1550, rows: stretched },
  { time: 1850, rows: extension },
  { time: 2150, rows: preparation },
  { time: 2500, rows: standing }
]

// Convert handcrafted artwork into the existing
// indexed palette without resizing the animal.
function createPose(rows) {
  const sprite = new Buf(WIDTH, HEIGHT)

  for (let y = 0; y < HEIGHT; y++) {
    const row = rows[y]

    for (let x = 0; x < WIDTH; x++) {
      const colour = colours[row[x]]

      if (colour !== undefined) {
        sprite.set(x, y, colour)
      }
    }
  }

  return sprite
}

// Generate each pose once.
// Never allocate new sprite buffers during playback.
const frames = keyPoses.map(pose => ({
  time: pose.time,
  sprite: createPose(pose.rows)
}))

export function catStretchSprite(elapsed = 0) {
  const time = Number.isFinite(elapsed)
    ? Math.max(0, Math.min(CAT_STRETCH_DURATION, elapsed))
    : 0

  let frame = frames[0]

  for (const candidate of frames) {
    if (candidate.time > time) break
    frame = candidate
  }

  return frame.sprite
}

export function catStretchState(elapsed = 0) {
  const time = Number.isFinite(elapsed)
    ? Math.max(0, Math.min(CAT_STRETCH_DURATION, elapsed))
    : 0

  const progress = time / CAT_STRETCH_DURATION

  let stage = 'preparation'

  if (time >= 2500) {
    stage = 'standing'
  } else if (time >= 1700) {
    stage = 'recovery'
  } else if (time >= 900) {
    stage = 'holding'
  } else if (time >= 300) {
    stage = 'extension'
  }

  return {
    sprite: catStretchSprite(time),
    stage,
    progress,
    finished: time >= CAT_STRETCH_DURATION
  }
}
