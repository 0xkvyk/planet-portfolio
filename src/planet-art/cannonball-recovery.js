export const SURFACE_RECOVERY_DURATION = 1.05

function clamp(value) {
  return Math.max(0, Math.min(1, value))
}

function smooth(value) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

function mix(a, b, amount) {
  return a + (b - a) * amount
}

export function surfaceRecovery(elapsed) {
  const progress = clamp(
    elapsed / SURFACE_RECOVERY_DURATION
  )

  // The swimmer first approaches the surface
  // in a mostly upright orientation.
  const breakthrough = smooth(progress / 0.3)

  // Begin leaning forward only after resurfacing.
  const horizontal = smooth(
    (progress - 0.3) / 0.7
  )

  // Fade into the original swimming artwork
  // only during the final portion of recovery.
  const swimmingBlend = smooth(
    (progress - 0.7) / 0.3
  )

  const tread =
    Math.sin(progress * Math.PI * 6) *
    Math.sin(progress * Math.PI) *
    (1 - horizontal)

  return {
    progress,

    phase: progress >= 1
      ? 'swimming'
      : progress < 0.3
        ? 'breakthrough'
        : progress < 0.6
          ? 'treading'
          : 'levelling',

    rotation: mix(
      0.47,
      Math.PI / 2,
      horizontal
    ),

    breakthrough,
    horizontal,
    swimmingBlend,

    tread,

    stroke: elapsed / 0.74,

    finished: progress >= 1
  }
}
