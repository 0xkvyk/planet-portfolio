import { N, bay } from './engine.js'

const TAU = Math.PI * 2

const clamp = (value, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value))

const objects = {
  moon: {
    longitude: 15,
    altitude: 0.23,
    radius: 13
  },
  ringedPlanet: {
    longitude: 310,
    altitude: 0.36,
    radius: 9
  }
}

// Both objects occupy permanent celestial coordinates.
// Their positions remain continuous across the world boundary.
export function celestialObjectPosition(
  longitude,
  angle,
  width
) {
  const relative =
    (longitude - angle) * Math.PI / 180

  return {
    x: width / 2 +
      Math.sin(relative) * width * 0.85,

    visibility: clamp(
      Math.cos(relative) * 3
    )
  }
}

function pixel(B, x, y, colour, visibility) {
  const px = Math.round(x)
  const py = Math.round(y)

  if (visibility <= 0) return
  if (bay(px, py) >= visibility) return

  B.set(px, py, colour)
}

// A subtle dithered halo, rather than an oversized glow.
function paintHalo(B, cx, cy, radius, visibility) {
  const outer = radius + 5

  for (let y = -outer; y <= outer; y++) {
    for (let x = -outer; x <= outer; x++) {
      const distance = Math.hypot(x, y)

      if (
        distance <= radius ||
        distance > outer
      ) continue

      const strength =
        (1 - (distance - radius) / 5) *
        0.18 * visibility

      pixel(
        B,
        cx + x,
        cy + y,
        N.band,
        strength
      )
    }
  }
}

export function paintCrescentMoon(
  B,
  cx,
  cy,
  radius = 13,
  visibility = 1
) {
  paintHalo(B, cx, cy, radius, visibility)

  for (let y = -radius; y <= radius; y++) {
    for (let x = -radius; x <= radius; x++) {
      const distance = Math.hypot(x, y)

      if (distance > radius) continue

      // An offset circular shadow creates the crescent.
      const shadow = Math.hypot(
        x - radius * 0.48,
        y + radius * 0.12
      )

      if (shadow < radius * 0.98) {
        // Extremely faint earthshine on the dark side.
        if (
          shadow > radius * 0.7 &&
          bay(x, y) < 0.15
        ) {
          pixel(
            B, cx + x, cy + y,
            N.sky, visibility
          )
        }

        continue
      }

      const edge = radius - distance

      let colour = N.cloud

      if (edge < 1.4) {
        colour = N.rockL
      } else if (
        Math.sin(x * 1.7 + y * 2.1) > 0.65
      ) {
        colour = N.rockL
      } else if (x < -radius * 0.4) {
        colour = N.star
      }

      pixel(
        B,
        cx + x,
        cy + y,
        colour,
        visibility
      )
    }
  }
}

// Render the rear and foreground portions separately
// so the rings correctly pass behind and in front
// of the planetary body.
function paintRings(
  B,
  cx,
  cy,
  radius,
  foreground,
  visibility
) {
  const tilt = -0.32
  const cs = Math.cos(tilt)
  const sn = Math.sin(tilt)

  for (const scale of [1.55, 1.8, 2.05]) {
    for (let i = 0; i < 180; i++) {
      const angle = i / 180 * TAU
      const front = Math.sin(angle) > 0

      if (front !== foreground) continue

      const u =
        Math.cos(angle) * radius * scale

      const v =
        Math.sin(angle) * radius * scale * 0.3

      const x = u * cs - v * sn
      const y = u * sn + v * cs

      pixel(
        B,
        cx + x,
        cy + y,
        scale === 1.8 ? N.rockL : N.dusk,
        visibility * 0.85
      )
    }
  }
}

export function paintRingedPlanet(
  B,
  cx,
  cy,
  radius = 9,
  visibility = 1
) {
  paintRings(
    B, cx, cy, radius,
    false, visibility
  )

  for (let y = -radius; y <= radius; y++) {
    for (let x = -radius; x <= radius; x++) {
      const distance = Math.hypot(x, y)

      if (distance > radius) continue

      const z = Math.sqrt(
        Math.max(
          0,
          radius ** 2 - distance ** 2
        )
      ) / radius

      const light = clamp(
        -x / radius * 0.45 + z * 0.65
      )

      const band = Math.sin(
        (y + x * 0.25) * 1.1
      )

      let colour = N.dusk

      if (light > 0.65) {
        colour = band > 0
          ? N.rockL
          : N.tent
      } else if (light > 0.35) {
        colour = band > 0
          ? N.rock
          : N.band
      } else {
        colour = N.shadow
      }

      pixel(
        B,
        cx + x,
        cy + y,
        colour,
        visibility
      )
    }
  }

  paintRings(
    B, cx, cy, radius,
    true, visibility
  )
}

export function paintCelestialObjects(
  B,
  angle,
  {
    skyHeight = B.h * 0.62
  } = {}
) {
  const moon = celestialObjectPosition(
    objects.moon.longitude,
    angle,
    B.w
  )

  const planet = celestialObjectPosition(
    objects.ringedPlanet.longitude,
    angle,
    B.w
  )

  if (moon.visibility > 0) {
    paintCrescentMoon(
      B,
      moon.x,
      skyHeight * objects.moon.altitude,
      objects.moon.radius,
      moon.visibility
    )
  }

  if (planet.visibility > 0) {
    paintRingedPlanet(
      B,
      planet.x,
      skyHeight * objects.ringedPlanet.altitude,
      objects.ringedPlanet.radius,
      planet.visibility
    )
  }
}
