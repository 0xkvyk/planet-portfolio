import { N, bay, rng } from './engine.js'
import { celestialAtmosphere } from './celestial-atmosphere.js'

const GALAXY_WIDTH = 2048
const GALAXY_HEIGHT = 256

const TAU = Math.PI * 2

const clamp = (value, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value))

const normalize = (value, size) =>
  ((value % size) + size) % size

function smooth(value) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

// Periodic cosmic structures remain continuous
// around the entire celestial world.
function cosmicNoise(u, v) {
  return (
    Math.sin(u * TAU * 3 + v * 7) * 0.34 +
    Math.sin(u * TAU * 7 - v * 13) * 0.23 +
    Math.cos(u * TAU * 13 + v * 19) * 0.15 +
    Math.sin(u * TAU * 29 - v * 31) * 0.08
  )
}

function galacticCentre(u) {
  return (
    0.43 +
    Math.sin(u * TAU) * 0.16 +
    Math.sin(u * TAU * 3 + 0.8) * 0.055
  )
}

export function galaxyDensity(u, v) {
  u = normalize(u, 1)

  const centre = galacticCentre(u)
  const noise = cosmicNoise(u, v)

  const width =
    0.115 +
    Math.sin(u * TAU * 2 + 1.2) * 0.025

  const distance = Math.abs(
    v - centre + noise * 0.045
  )

  const band = Math.exp(
    -(distance * distance) /
    (width * width)
  )

  // Dark interstellar dust divides the bright central band.
  const dustCentre =
    centre +
    Math.sin(u * TAU * 5) * 0.035

  const dustLane = Math.exp(
    -Math.pow((v - dustCentre) / 0.024, 2)
  )

  const cloud = clamp(
    0.65 + noise * 0.65
  )

  return clamp(
    band * cloud *
    (1 - dustLane * 0.68)
  )
}

// Precompute the galactic density once.
// Rendering does not regenerate the nebula.
const densityMap = new Uint8Array(
  GALAXY_WIDTH * GALAXY_HEIGHT
)

for (let y = 0; y < GALAXY_HEIGHT; y++) {
  for (let x = 0; x < GALAXY_WIDTH; x++) {
    densityMap[y * GALAXY_WIDTH + x] =
      Math.round(
        galaxyDensity(
          x / GALAXY_WIDTH,
          y / GALAXY_HEIGHT
        ) * 255
      )
  }
}

const random = rng(41829)

// Star clusters are permanently embedded in the galaxy.
const galacticStars = Array.from(
  { length: 4200 },
  () => {
    const u = random()

    const spread =
      (random() + random() + random() - 1.5) * 0.26

    const v = galacticCentre(u) + spread

    return {
      u,
      v,
      brightness: random(),
      visibility: random()
    }
  }
)

export function galaxyScreenX(u, angle, width) {
  const offset =
    normalize(angle, 360) / 360

  const relative =
    normalize(u - offset + 0.5, 1) - 0.5

  return relative * GALAXY_WIDTH + width / 2
}

export function paintMilkyWay(
  B,
  angle,
  {
    skyHeight = B.h * 0.62,
    intensity = 0.8
  } = {}
) {
  const atmosphere = celestialAtmosphere(angle)

  const offset =
    normalize(angle, 360) / 360 * GALAXY_WIDTH

  const power = clamp(intensity)

  const height = Math.min(
    B.h,
    Math.max(1, Math.floor(skyHeight))
  )

  // Regional atmosphere affects the same galactic artwork.
  // It does not replace or regenerate the galaxy.

  const blueWeight =
    atmosphere.nebula[2] / 255

  const greenWeight =
    atmosphere.nebula[1] / 255

  for (let y = 0; y < height; y++) {
    const mapY = Math.min(
      GALAXY_HEIGHT - 1,
      Math.floor(y / height * GALAXY_HEIGHT)
    )

    for (let x = 0; x < B.w; x++) {
      const mapX = Math.floor(
        normalize(
          x - B.w / 2 + offset,
          GALAXY_WIDTH
        )
      )

      const density =
        densityMap[
          mapY * GALAXY_WIDTH + mapX
        ] / 255 * power

      if (density < 0.08) continue

      const threshold = bay(mapX, mapY)

      if (threshold > density * 0.68) continue

      let colour = N.sky

      if (density > 0.5) {
        colour = threshold < blueWeight * 0.4
          ? N.band
          : N.dusk
      } else if (density > 0.28) {
        colour = threshold < greenWeight * 0.3
          ? N.dusk
          : N.shadow
      }

      B.set(x, y, colour)
    }
  }

  // Render the persistent galactic star clusters.
  for (const star of galacticStars) {
    const x = Math.round(
      galaxyScreenX(star.u, angle, B.w)
    )

    if (x < 0 || x >= B.w) continue

    const y = Math.round(star.v * height)

    if (y < 0 || y >= height) continue

    if (star.visibility > power) continue

    let colour = N.band

    if (star.brightness > 0.98) {
      colour = N.star
    } else if (star.brightness > 0.85) {
      colour = N.cloud
    } else if (star.brightness > 0.55) {
      colour = N.rockL
    }

    B.set(x, y, colour)
  }
}

export function galacticStarCount() {
  return galacticStars.length
}
