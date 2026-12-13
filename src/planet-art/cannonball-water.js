import { N, bay, rng } from './engine.js'

export const SPLASH_DURATION = 1600

const random = rng(2841)

// Generate deterministic water particles once.
const droplets = Array.from({ length: 64 }, (_, i) => {
  const side = i % 2 === 0 ? -1 : 1
  const central = i < 18

  return {
    vx: central
      ? (random() - 0.5) * 24
      : side * (24 + random() * 66),

    vy: central
      ? 100 + random() * 65
      : 55 + random() * 80,

    size: random() > 0.78 ? 2 : 1,
    colour: i % 3 === 0 ? N.star : N.oL,
    delay: random() * 0.08
  }
})

const bubbles = Array.from({ length: 24 }, () => ({
  offset: (random() - 0.5) * 20,
  speed: 18 + random() * 30,
  delay: random() * 0.65,
  phase: random() * Math.PI * 2
}))

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

// Draw a particle relative to the curved planetary surface.
function surfacePixel(B, x, y, rotation, u, v, colour) {
  const cs = Math.cos(rotation)
  const sn = Math.sin(rotation)

  B.set(
    Math.round(x + u * cs - v * sn),
    Math.round(y + u * sn + v * cs),
    colour
  )
}

// The caller supplies the actual water impact position.
// All surface effects remain anchored to that position.
export function paintCannonballSplash(
  B,
  x,
  y,
  elapsed,
  rotation = 0,
  reduced = false,
  strength = 1
) {
  if (elapsed < 0 || elapsed >= SPLASH_DURATION) return

  const power = clamp(strength, 0, 1)
  if (power === 0) return

  const seconds = elapsed / 1000

  // Reduced motion retains a subtle impact ripple.
  if (!reduced) {
    for (const drop of droplets) {
      const t = seconds - drop.delay

      if (t < 0 || t > 0.95) continue

      const dx = drop.vx * t * power

      const dy = (
        -drop.vy * t +
        180 * t * t
      ) * power

      // Droplets disappear when they return to the water.
      if (dy >= 0) continue

      const fade = clamp(
        (t - 0.55) / 0.4,
        0,
        1
      )

      for (let py = 0; py < drop.size; py++) {
        for (let px = 0; px < drop.size; px++) {
          if (bay(
            Math.floor(dx) + px,
            Math.floor(dy) + py
          ) < fade) continue

          surfacePixel(
            B, x, y, rotation,
            dx + px,
            dy + py,
            drop.colour
          )
        }
      }
    }
  }

  // Expanding surface foam.
  if (seconds < 1.2) {
    const width = (8 + seconds * 30) * power
    const fade = seconds / 1.2

    for (let u = -width; u <= width; u++) {
      for (let v = -2; v <= 2; v++) {
        if (
          Math.abs(u / width) +
          Math.abs(v / 3) > 1
        ) continue

        if (bay(Math.floor(u), v) < fade) continue

        surfacePixel(
          B, x, y, rotation,
          u, v,
          v === 0 ? N.star : N.oL
        )
      }
    }
  }

  // Two expanding surface ripples.
  for (const delay of [0, 0.22]) {
    const age = seconds - delay

    if (age < 0 || age > 1.38) continue

    const spread = (4 + age * 44) * power
    const fade = age / 1.38

    for (let i = 0; i < 80; i++) {
      const a = i / 80 * Math.PI * 2
      const u = Math.cos(a) * spread
      const v = Math.sin(a) * spread * 0.08

      if (bay(
        Math.floor(u),
        Math.floor(v)
      ) < fade) continue

      surfacePixel(
        B, x, y, rotation,
        u, v, N.oL
      )
    }
  }
}

// Bubbles originate from the submerged character
// and rise independently towards the water surface.
export function paintCannonballBubbles(
  B,
  x,
  y,
  elapsed,
  depth,
  rotation = 0,
  reduced = false
) {
  if (reduced || depth <= 0) return
  if (elapsed < 0 || elapsed > 1600) return

  const seconds = elapsed / 1000

  for (const bubble of bubbles) {
    const t = seconds - bubble.delay

    if (t < 0) continue

    const rise = t * bubble.speed

    if (rise >= depth) continue

    const dx = bubble.offset * 0.5 +
      Math.sin(t * 5 + bubble.phase) * 2

    surfacePixel(
      B, x, y, rotation,
      dx, -rise, N.oL
    )

    if (depth - rise > 8) {
      surfacePixel(
        B, x, y, rotation,
        dx + 1, -rise - 1, N.oM
      )
    }
  }
}
