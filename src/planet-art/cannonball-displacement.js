import { N, bay, rng } from './engine.js'

export const WATER_DISTURBANCE_DURATION = 2400

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value))

const random = rng(4182)

// Each droplet retains its own trajectory.
const droplets = Array.from({ length: 48 }, (_, index) => {
  const side = index % 2 ? 1 : -1
  const central = index < 12

  return {
    delay: random() * 0.12,
    vx: central
      ? (random() - 0.5) * 16
      : side * (14 + random() * 36),

    vy: central
      ? 80 + random() * 45
      : 45 + random() * 65,

    size: random() > 0.85 ? 2 : 1,
    colour: index % 3 === 0 ? N.star : N.oL
  }
})

// Local surface depression followed by travelling waves.
// Positive displacement moves the surface into the water.
export function waterDisplacement(
  distance,
  elapsed,
  strength = 1
) {
  if (
    elapsed <= 0 ||
    elapsed >= WATER_DISTURBANCE_DURATION
  ) return 0

  const age = elapsed / 1000
  const power = clamp(strength, 0, 1)

  const cavity = age < 0.48
    ? 5 *
      Math.sin(Math.PI * age / 0.48) *
      Math.exp(-(distance ** 2) / 120)
    : 0

  let waves = 0

  for (let index = 0; index < 4; index++) {
    const waveAge = age - index * 0.16

    if (waveAge <= 0) continue

    const travelled = waveAge * 48
    const offset = Math.abs(distance) - travelled

    const envelope =
      Math.exp(-(offset ** 2) / 180)

    const damping = Math.exp(-waveAge * 1.35)

    const amplitude = 1.8 / (index + 1)

    waves +=
      Math.sin(offset * 0.34) *
      envelope *
      damping *
      amplitude
  }

  const finalFade = clamp(
    (2.4 - age) / 0.35,
    0,
    1
  )

  return (cavity + waves) * power * finalFade
}

// Convert surface-relative coordinates into screen coordinates.
function createSurfaceTarget(
  buffer,
  x,
  y,
  rotation,
  allowPixel
) {
  const cs = Math.cos(rotation)
  const sn = Math.sin(rotation)

  return {
    set(u, v, colour) {
      const px = Math.round(x + u * cs - v * sn)
      const py = Math.round(y + u * sn + v * cs)

      if (!allowPixel || allowPixel(px, py)) {
        buffer.set(px, py, colour)
      }
    }
  }
}

// Connected water sheets form the crown before breaking
// into smaller droplets.
function paintCrown(target, age, power) {
  if (age <= 0 || age >= 0.75) return

  const progress = age / 0.75

  const height =
    24 * Math.sin(Math.PI * progress) * power

  const spread = (5 + age * 32) * power

  for (const side of [-1, 1]) {
    for (let step = 0; step <= 40; step++) {
      const t = step / 40

      const u = side * (
        4 + spread * t
      )

      const v =
        -height * Math.sin(t * Math.PI * 0.7)

      const thickness =
        (3 - 2 * t) * (1 - progress * 0.6)

      for (let layer = 0; layer < thickness; layer++) {
        target.set(
          u,
          v + layer,
          layer === 0 ? N.oL : N.oM
        )
      }

      // Bright foam along the breaking edge.
      if (step % 3 === 0 && t > 0.45) {
        target.set(u, v - 1, N.star)
      }
    }
  }
}

// A delayed central jet follows the collapse of the cavity.
function paintSecondaryJet(target, age, power) {
  const jetAge = age - 0.32

  if (jetAge <= 0 || jetAge >= 0.65) return

  const progress = jetAge / 0.65

  const height =
    12 * Math.sin(progress * Math.PI) * power

  for (let h = 0; h < height; h++) {
    const taper = 1 - h / Math.max(1, height)

    const width = Math.max(
      1,
      Math.round(2 * taper * power)
    )

    for (let x = -width; x <= width; x++) {
      target.set(
        x,
        -h,
        Math.abs(x) < 1 ? N.star : N.oL
      )
    }
  }
}

function paintDroplets(target, age, power) {
  for (const drop of droplets) {
    const t = age - drop.delay

    if (t <= 0 || t > 1.2) continue

    const dx = drop.vx * t * power

    const dy = (
      -drop.vy * t +
      180 * t * t
    ) * power

    if (dy >= 0) continue

    const fade = clamp(
      (t - 0.65) / 0.55,
      0,
      1
    )

    for (let j = 0; j < drop.size; j++) {
      if (bay(Math.floor(dx), j) < fade) continue

      target.set(
        dx,
        dy + j,
        drop.colour
      )
    }
  }
}

function paintFoam(target, age, power) {
  if (age >= 1.6) return

  const width = (4 + age * 18) * power
  const fade = age / 1.6

  for (let u = -width; u <= width; u++) {
    const distance = Math.abs(u / width)

    for (let v = -2; v <= 2; v++) {
      if (distance + Math.abs(v) / 3 > 1) continue
      if (bay(Math.floor(u), v) < fade) continue

      target.set(
        u,
        v + waterDisplacement(u, age * 1000, power),
        v === 0 ? N.star : N.oL
      )
    }
  }
}

export function paintWaterDisplacement(
  buffer,
  x,
  y,
  elapsed,
  {
    rotation = 0,
    strength = 1,
    reduced = false,
    allowPixel
  } = {}
) {
  if (
    elapsed < 0 ||
    elapsed >= WATER_DISTURBANCE_DURATION
  ) return

  const power = clamp(strength, 0, 1)

  if (power === 0) return

  const age = elapsed / 1000

  const target = createSurfaceTarget(
    buffer,
    x,
    y,
    rotation,
    allowPixel
  )

  if (!reduced) {
    paintCrown(target, age, power)
    paintSecondaryJet(target, age, power)
    paintDroplets(target, age, power)
  }

  paintFoam(target, age, power)

  // Highlights follow the displaced surface.
  const range = Math.min(80, 8 + age * 35)
  const fade = age / 2.4

  for (let u = -range; u <= range; u++) {
    const displacement = waterDisplacement(
      u,
      elapsed,
      power
    )

    if (Math.abs(displacement) < 0.35) continue
    if (bay(Math.floor(u), 0) < fade) continue

    target.set(
      u,
      displacement,
      N.oL
    )
  }
}
