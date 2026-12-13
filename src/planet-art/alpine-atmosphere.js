import { N, T } from './engine.js'

const clamp = n => Math.max(0, Math.min(1, n))

function random(seed) {
  const n = Math.sin(seed * 127.1) * 43758.5453
  return n - Math.floor(n)
}

// Fine snow drifting from Everest's upper ridge.
// All effects are drawn on the current frame only.
export function paintSummitSnow(
  B,
  summitX,
  summitY,
  time,
  intensity = 1
) {
  const strength = clamp(intensity)
  const count = Math.round(14 * strength)

  for (let i = 0; i < count; i++) {
    const age = (
      time / 2400 + random(i + 11)
    ) % 1

    const distance = age * 27

    const x = Math.round(
      summitX + 3 + distance
    )

    const y = Math.round(
      summitY + 7 +
      random(i + 31) * 12 -
      age * 6 +
      Math.sin(age * 5 + i) * 2
    )

    if (age > 0.8 && i % 2 === 0) continue

    B.set(
      x,
      y,
      i % 5 === 0 ? N.star : N.rockL
    )

    // Occasional short wind streak.
    if (i % 6 === 0 && age < 0.5) {
      B.set(x - 1, y, N.cloud)
    }
  }
}

// Thin atmospheric cloud fragments.
// Restrict them to existing sky colours so they
// cannot obscure the mountain or character.
export function paintAlpineClouds(
  B,
  centreX,
  groundY,
  time,
  intensity = 1
) {
  const strength = clamp(intensity)

  if (strength <= 0) return

  for (let cloud = 0; cloud < 2; cloud++) {
    const drift = (
      time / 1800 + cloud * 21
    ) % 54

    const x = Math.round(
      centreX - 85 + cloud * 90 + drift
    )

    const y = Math.round(
      groundY - 31 - cloud * 19
    )

    for (let dx = -20; dx <= 20; dx++) {
      for (let dy = -2; dy <= 2; dy++) {
        const px = x + dx
        const py = y + dy

        if (
          px < 0 || py < 0 ||
          px >= B.w || py >= B.h
        ) continue

        const density =
          1 - Math.abs(dx) / 21

        if (
          random(dx * 13 + dy * 7 + cloud * 31) >
          density * strength * 0.55
        ) continue

        const existing = B.get(px, py)

        // Never paint over terrain or solid objects.
        if (
          existing !== N.space &&
          existing !== T
        ) continue

        B.set(
          px,
          py,
          dy === 0 ? N.sil : N.dusk
        )
      }
    }
  }
}

// One brief meteor approximately every 18 seconds.
// Coordinates are relative to the visible camera.
export function shootingStarPosition(time) {
  const cycle = Math.floor(time / 18000)
  const elapsed = time % 18000

  if (elapsed > 1100) return null

  const p = elapsed / 1100

  return {
    x: 0.22 + random(cycle + 62) * 0.38 + p * 0.22,
    y: 0.12 + random(cycle + 81) * 0.12 + p * 0.12,
    length: Math.round(Math.sin(p * Math.PI) * 9),
    brightness: Math.sin(p * Math.PI)
  }
}
