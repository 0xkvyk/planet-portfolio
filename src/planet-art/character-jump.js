export const JUMP_DURATION = 650
export const JUMP_HEIGHT = 24

// A smooth jump arc with acceleration towards the ground.
export function jumpHeight(elapsed) {
  const progress = Math.max(
    0,
    Math.min(1, elapsed / JUMP_DURATION)
  )

  return 4 * JUMP_HEIGHT * progress * (1 - progress)
}

export function jumpFinished(elapsed) {
  return elapsed >= JUMP_DURATION
}

// Match the existing scene renderer's swimming threshold.
function smoothstep(value) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

export function isSwimmingAngle(degrees) {
  const normalized = ((degrees % 360) + 360) % 360
  const radians = normalized * Math.PI / 180

  const wet = Math.min(
    smoothstep((radians - Math.PI) / 0.12),
    smoothstep((Math.PI * 1.5 - radians) / 0.12)
  )

  return wet > 0.5
}


// Unlike jumpHeight, this trajectory continues below land level
// so a jump can naturally finish at the lower ocean surface.
export function airborneHeight(elapsed) {
  const progress = Math.max(0, elapsed / JUMP_DURATION)

  return 4 * JUMP_HEIGHT * progress * (1 - progress)
}

// Match the curved planet's existing shoreline elevation.
export function waterSurfaceOffset(degrees) {
  const normalized = ((degrees % 360) + 360) % 360
  const radians = normalized * Math.PI / 180

  return 7 * Math.min(
    smoothstep((radians - Math.PI) / 0.12),
    smoothstep((Math.PI * 1.5 - radians) / 0.12)
  )
}
