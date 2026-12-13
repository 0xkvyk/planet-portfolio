import { N, bay } from './engine.js'

import {
  celestialAtmosphere
} from './celestial-atmosphere.js'

const TAU = Math.PI * 2

const clamp = (value, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value))

function smooth(value) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

// The aurora belongs to the continuous celestial world.
// Its intensity depends on location rather than biome switching.

export function auroraIntensity(angle) {
  const atmosphere = celestialAtmosphere(angle)

  return smooth(atmosphere.aurora) * 0.65
}

// Multiple overlapping curtains create organic movement.

export function auroraCurtain(u, time, layer = 0) {
  const phase = layer * 1.7

  return (
    0.28 +
    Math.sin(u * TAU * 2 + time * 0.09 + phase) * 0.065 +
    Math.sin(u * TAU * 5 - time * 0.06 + phase) * 0.025 +
    Math.sin(u * TAU * 9 + time * 0.04) * 0.012
  )
}

export function paintAurora(
  B,
  angle,
  now,
  {
    reduced = false,
    skyHeight = B.h * 0.62
  } = {}
) {
  const intensity = auroraIntensity(angle)

  if (intensity <= 0) return

  const time = reduced ? 0 : now / 1000

  const worldOffset =
    ((angle % 360) + 360) % 360 / 360

  for (let layer = 0; layer < 3; layer++) {
    const layerStrength =
      intensity * (1 - layer * 0.22)

    for (let x = 0; x < B.w; x++) {
      const u =
        worldOffset +
        (x - B.w / 2) / 1400

      const centre =
        auroraCurtain(u, time, layer) * skyHeight

      const height =
        15 +
        Math.sin(u * TAU * 4 + layer) * 7

      const folds =
        0.65 +
        Math.sin(u * TAU * 22 + time * 0.15) * 0.35

      for (let j = 0; j <= height; j++) {
        const y = Math.round(centre - j)

        const vertical = j / height

        const brightness =
          Math.pow(1 - vertical, 1.7) *
          folds *
          layerStrength

        if (bay(x, y) >= brightness) continue

        let colour = N.oD

        if (vertical < 0.16) {
          colour = N.oL
        } else if (vertical < 0.65) {
          colour = N.oM
        } else if (layer === 2) {
          colour = N.band
        }

        B.set(x, y, colour)
      }
    }
  }
}

// Moonlight remains tied to the same celestial longitude
// as the crescent moon.

export function moonlightIntensity(angle) {
  const relative =
    (15 - angle) * Math.PI / 180

  return smooth(
    clamp(Math.cos(relative) * 3)
  )
}

// Reflection intensity varies with distance from the
// reflected light path and depth below the waterline.

export function moonlightReflection(
  angle,
  distance,
  depth,
  now,
  reduced = false
) {
  if (depth < 0 || depth > 18) return 0

  const time = reduced ? 0 : now / 1000

  const illumination = moonlightIntensity(angle)

  const width = 5 + depth * 0.85

  const centre =
    Math.sin(depth * 0.4 + time * 0.7) * 3

  const horizontal = Math.exp(
    -Math.pow((distance - centre) / width, 2)
  )

  const shimmer =
    0.55 +
    Math.sin(depth * 1.9 - time * 1.4) * 0.25 +
    Math.sin(distance * 0.45 + time * 0.8) * 0.15

  const fade = 1 - depth / 18

  return clamp(
    horizontal *
    shimmer *
    fade *
    illumination
  )
}
