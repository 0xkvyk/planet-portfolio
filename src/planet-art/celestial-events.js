import { N, bay, rng } from './engine.js'

const CYCLE_DURATION = 480000

const random = rng(72184)

const events = []

// Schedule deterministic celestial events.
// Travelling does not reset the celestial timeline.

let nextShootingStar = 12000

while (nextShootingStar < CYCLE_DURATION - 5000) {
  events.push({
    type: 'shooting-star',
    start: nextShootingStar,
    duration: 850 + random() * 550,
    longitude: random() * 360,
    altitude: 0.12 + random() * 0.24,
    direction: random() > 0.5 ? 1 : -1,
    speed: 85 + random() * 45
  })

  nextShootingStar += 20000 + random() * 25000
}

// A coordinated meteor shower.
for (let i = 0; i < 12; i++) {
  events.push({
    type: 'meteor',
    start: 210000 + i * 650,
    duration: 1000 + random() * 500,
    longitude: 135 + (random() - 0.5) * 65,
    altitude: 0.05 + random() * 0.3,
    direction: 1,
    speed: 100 + random() * 45
  })
}

// A distant comet moves considerably slower.
events.push({
  type: 'comet',
  start: 365000,
  duration: 24000,
  longitude: 310,
  altitude: 0.16,
  direction: -1,
  speed: 5
})

const clamp = value =>
  Math.max(0, Math.min(1, value))

const normalize = (value, size) =>
  ((value % size) + size) % size

function smooth(value) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

export function celestialEventState(now) {
  const time = normalize(now, CYCLE_DURATION)

  return events
    .filter(event =>
      time >= event.start &&
      time < event.start + event.duration
    )
    .map(event => {
      const elapsed = time - event.start
      const progress = elapsed / event.duration

      // Fade in and fade out without flashing.
      const visibility =
        smooth(progress / 0.15) *
        smooth((1 - progress) / 0.25)

      return {
        ...event,
        elapsed,
        progress,
        visibility
      }
    })
}

function eventPosition(event, angle, width, height) {
  const relative =
    (event.longitude - angle) * Math.PI / 180

  const visibility = clamp(
    Math.cos(relative) * 3
  )

  return {
    x: width / 2 +
      Math.sin(relative) * width * 0.85,

    y: height * event.altitude,

    visibility:
      visibility * event.visibility
  }
}

function pixel(B, x, y, colour, opacity) {
  const px = Math.round(x)
  const py = Math.round(y)

  if (bay(px, py) >= opacity) return

  B.set(px, py, colour)
}

function paintShootingStar(B, event, position) {
  const seconds = event.elapsed / 1000

  const distance = event.speed * seconds

  const x =
    position.x +
    distance * event.direction

  const y =
    position.y +
    distance * 0.38

  const length = Math.min(20, distance)

  for (let i = 0; i <= length; i++) {
    const fade = 1 - i / Math.max(1, length)

    pixel(
      B,
      x - i * event.direction,
      y - i * 0.38,
      i < 3 ? N.star : N.rockL,
      fade * position.visibility
    )
  }

  pixel(
    B, x, y,
    N.star,
    position.visibility
  )
}

function paintComet(B, event, position) {
  const seconds = event.elapsed / 1000

  const x =
    position.x +
    seconds * event.speed * event.direction

  const y =
    position.y +
    Math.sin(seconds * 0.08) * 3

  const tailLength = 38

  for (let i = 0; i < tailLength; i++) {
    const progress = i / tailLength
    const fade = (1 - progress) ** 2

    const tx = x - i * event.direction

    const ty = y +
      Math.sin(progress * Math.PI / 2) * 7

    const width = 1 + progress * 3

    for (let j = -width; j <= width; j++) {
      pixel(
        B,
        tx,
        ty + j,
        i < 8 ? N.cloud : N.band,
        fade * position.visibility *
          (1 - Math.abs(j) / (width + 1))
      )
    }
  }

  // A compact luminous nucleus.
  pixel(B, x, y, N.star, position.visibility)
  pixel(B, x + 1, y, N.cloud, position.visibility)
  pixel(B, x, y - 1, N.cloud, position.visibility)
}

export function paintCelestialEvents(
  B,
  angle,
  now,
  {
    reduced = false,
    skyHeight = B.h * 0.62
  } = {}
) {
  if (reduced) return

  for (const event of celestialEventState(now)) {
    const position = eventPosition(
      event,
      angle,
      B.w,
      skyHeight
    )

    if (position.visibility <= 0) continue

    if (event.type === 'comet') {
      paintComet(B, event, position)
    } else {
      paintShootingStar(B, event, position)
    }
  }
}
