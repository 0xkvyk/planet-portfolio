import { N, T } from './engine.js'
import { characterSprite } from './character.js'
import { climbingCharacter } from './climbing-character.js'

export const MOUNTAIN_ANGLE = 128
export const CLIMB_DURATION = 8400
export const DESCENT_DURATION = 6500

const clamp = value => Math.max(0, Math.min(1, value))
const smooth = value => value * value * (3 - 2 * value)

// Hidden movement coordinates.
// Nothing resembling stairs is drawn.
export const mountainTrail = [
  [58, 107],
  [54, 95],
  [57, 82],
  [55, 69],
  [59, 55],
  [60, 43],
  [63, 36]
]

function mountainPosition(progress, descending = false) {
  const p = clamp(progress)
  const cycles = 6

  // Advance mainly during the pulling portion
  // of each climbing cycle.
  const cycle = Math.min(cycles - 1, Math.floor(p * cycles))
  const local = p === 1 ? 1 : p * cycles - cycle

  const movement = descending
    ? smooth(local)
    : smooth(clamp((local - 0.28) / 0.55))

  const from = mountainTrail[cycle]
  const to = mountainTrail[cycle + 1]

  const x = from[0] + (to[0] - from[0]) * movement
  const y = from[1] + (to[1] - from[1]) * movement

  return {
    x,
    y,
    frame: Math.floor(local * 8),
    local,
    progress: p,
  }
}

function copySprite(target, sprite, x, y) {
  const ox = Math.round(x - sprite.w / 2)
  const oy = Math.round(y - sprite.h + 1)

  for (let sy = 0; sy < sprite.h; sy++) {
    for (let sx = 0; sx < sprite.w; sx++) {
      const colour = sprite.d[sy * sprite.w + sx]

      if (colour !== T) {
        target.set(ox + sx, oy + sy, colour)
      }
    }
  }
}


function drawSafetyRope(mountain, position, descending) {
  const x = Math.round(position.x)
  const y = Math.round(position.y - 8)

  if (descending) {
    // Connected to the summit anchor.
    mountain.line(39, 22, x, y, N.wSh)
    mountain.line(40, 22, x + 1, y, N.tent)
  } else {
    // Rope trails behind the climber.
    const bendX = x - 4
    const bendY = Math.min(81, y + 13)

    mountain.line(x, y, bendX, bendY, N.tent)
    mountain.line(bendX, bendY, 39, 82, N.earth)
  }
}

function drawIceParticles(mountain, position) {
  const { x, y, frame, local } = position

  // Ice chips when an axe connects.
  if (frame === 2 || frame === 6) {
    const side = frame === 2 ? 1 : -1

    for (let i = 0; i < 5; i++) {
      mountain.set(
        Math.round(x + side * (6 + i)),
        Math.round(y - 17 + i * 1.5 + local * 3),
        i % 2 ? N.cloud : N.star
      )
    }
  }

  // Small flakes beneath planted boots.
  if (frame === 3 || frame === 7) {
    for (let i = 0; i < 3; i++) {
      mountain.set(
        Math.round(x - 3 + i * 3),
        Math.round(y + 1 + i),
        y < 40 ? N.star : N.rockL
      )
    }
  }
}

function drawSnowTexture(mountain) {
  // Add subtle texture only where the mountain already exists.
  // No paths, steps or artificial footholds.
  for (let y = 23; y < 43; y++) {
    for (let x = 25; x < 52; x++) {
      if (mountain.get(x, y) === T) continue

      const grain = (x * 17 + y * 29) % 37

      if (grain === 0) {
        mountain.set(x, y, N.star)
      } else if (grain === 1) {
        mountain.set(x, y, N.cloud)
      }
    }
  }
}

export function drawAlpineMountain(
  mountain,
  transition = null
) {
  drawSnowTexture(mountain)

  if (!transition) {
    return mountain
  }

  const progress = clamp(transition.progress)

  // Descent is rendered separately in the open sky.
  if (transition.descending) return mountain


  if (transition.atSummit) {
    // Return to the ordinary character appearance at the summit.
    const person = characterSprite(false, false, 0)

    copySprite(mountain, person, 63, 29)

    return mountain
  }

  const position = mountainPosition(
    progress,
    transition.descending
  )

  const person = climbingCharacter(
    transition.reduced ? 0 : position.frame,
    transition.descending
  )

  drawSafetyRope(
    mountain,
    position,
    transition.descending
  )

  if (!transition.reduced) {
    drawIceParticles(mountain, position)
  }

  copySprite(
    mountain,
    person,
    position.x,
    position.y
  )

  return mountain
}
