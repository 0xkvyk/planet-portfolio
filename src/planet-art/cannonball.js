export const CANNONBALL_ENTRY_DURATION = 120
export const CANNONBALL_DIVE_DURATION = 400
export const CANNONBALL_RISE_DURATION = 650
export const CANNONBALL_MAX_DEPTH = 42

export const CANNONBALL_DURATION =
  CANNONBALL_ENTRY_DURATION +
  CANNONBALL_DIVE_DURATION +
  CANNONBALL_RISE_DURATION

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(value) {
  const t = clamp(value, 0, 1)
  return t * t * (3 - 2 * t)
}

// The dive begins only after physical water contact.
export function cannonballState(
  elapsed,
  availableDepth = CANNONBALL_MAX_DEPTH
) {
  const time = Math.max(0, elapsed)

  const maximumDepth = clamp(
    availableDepth,
    0,
    CANNONBALL_MAX_DEPTH
  )

  const entryDepth = maximumDepth * 0.25

  if (time < CANNONBALL_ENTRY_DURATION) {
    const p = time / CANNONBALL_ENTRY_DURATION

    return {
      phase: 'impact',
      depth: entryDepth * p,
      tuck: 1,
      rotation: 0.15 * p,
      resistance: 1 - 0.25 * p,
      finished: false
    }
  }

  const diveTime =
    time - CANNONBALL_ENTRY_DURATION

  if (diveTime < CANNONBALL_DIVE_DURATION) {
    const p = diveTime / CANNONBALL_DIVE_DURATION

    // Momentum gradually dissipates underwater.
    const ease = 1 - (1 - p) ** 2

    return {
      phase: 'diving',
      depth: entryDepth +
        (maximumDepth - entryDepth) * ease,
      tuck: 1 - smoothstep(p) * 0.35,
      rotation: 0.15 + smoothstep(p) * 0.35,
      resistance: 0.75 - ease * 0.55,
      finished: false
    }
  }

  const riseTime =
    diveTime - CANNONBALL_DIVE_DURATION

  const p = clamp(
    riseTime / CANNONBALL_RISE_DURATION,
    0,
    1
  )

  const ease = smoothstep(p)

  return {
    phase: p === 1 ? 'swimming' : 'resurfacing',
    depth: maximumDepth * (1 - ease),
    tuck: 0.65 * (1 - ease),
    rotation: 0.5 +
      (Math.PI / 2 - 0.5) * ease,
    resistance: 0.2 + ease * 0.8,
    finished: p === 1
  }
}

// Detect descending contact with the water surface.
export function hasWaterContact(
  previousHeight,
  currentHeight,
  waterDepth,
  descending
) {
  if (!descending) return false

  const surfaceHeight = -Math.max(0, waterDepth)

  return (
    previousHeight >= surfaceHeight &&
    currentHeight <= surfaceHeight
  )
}
