import { N, rng, bay } from './engine.js'

const WORLD_WIDTH = 4096

const normalize = (value, size) =>
  ((value % size) + size) % size

const random = rng(7219)

const layers = [
  {
    count: 650,
    repeats: 1,
    brightness: 0.42,
    size: 1
  },
  {
    count: 240,
    repeats: 2,
    brightness: 0.65,
    size: 1
  },
  {
    count: 65,
    repeats: 3,
    brightness: 0.9,
    size: 1
  },
  {
    count: 12,
    repeats: 4,
    brightness: 1,
    size: 2
  }
]

// Generate each celestial layer once.
// Star positions remain stable throughout exploration.

const starLayers = layers.map(layer => ({
  ...layer,

  stars: Array.from(
    { length: layer.count },
    () => ({
      x: random() * WORLD_WIDTH,
      y: random(),
      brightness: 0.55 + random() * 0.45,
      phase: random() * Math.PI * 2,
      frequency: 0.4 + random() * 0.8,
      colour: random()
    })
  )
}))

export function starScreenX(
  position,
  angle,
  repeats,
  width
) {
  const rotation = normalize(angle, 360) / 360

  const offset =
    rotation * WORLD_WIDTH * repeats

  const x = normalize(
    position - offset + WORLD_WIDTH / 2,
    WORLD_WIDTH
  ) - WORLD_WIDTH / 2

  return x + width / 2
}

export function celestialStarCount() {
  return starLayers.reduce(
    (total, layer) => total + layer.stars.length,
    0
  )
}

export function paintCelestialStars(
  buffer,
  angle,
  now,
  {
    reduced = false,
    skyHeight = buffer.h * 0.62
  } = {}
) {
  const seconds = now / 1000

  for (const layer of starLayers) {
    for (const star of layer.stars) {
      const x = Math.round(
        starScreenX(
          star.x,
          angle,
          layer.repeats,
          buffer.w
        )
      )

      if (x < -2 || x >= buffer.w + 2) continue

      const y = Math.round(
        star.y * skyHeight
      )

      const twinkle = reduced
        ? 0.92
        : 0.92 + Math.sin(
            seconds * star.frequency +
            star.phase
          ) * 0.08

      const brightness =
        layer.brightness *
        star.brightness *
        twinkle

      let colour = N.rockL

      if (brightness > 0.8) {
        colour = N.star
      } else if (brightness > 0.5) {
        colour = N.cloud
      } else if (star.colour > 0.65) {
        colour = N.band
      }

      // Stable pixel dithering preserves subdued stars.
      if (
        brightness < 0.35 &&
        bay(Math.floor(star.x), Math.floor(star.y * 1000)) >
          brightness * 2
      ) continue

      buffer.set(x, y, colour)

      if (layer.size === 2) {
        buffer.set(x - 1, y, N.rockL)
        buffer.set(x + 1, y, N.rockL)
        buffer.set(x, y - 1, N.rockL)
        buffer.set(x, y + 1, N.rockL)
        buffer.set(x, y, N.star)
      }
    }
  }
}
