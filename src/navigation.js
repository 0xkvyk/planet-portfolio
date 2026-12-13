export function normalizeAngle(angle) {
  return ((angle % 360) + 360) % 360
}

// Find the shortest signed distance around the planet.
export function shortestDelta(current, target) {
  return normalizeAngle(target - current + 180) - 180
}

// Advance towards the destination without overshooting.
export function navigationStep(current, target, maxDistance) {
  const delta = shortestDelta(current, target)
  const distance = Math.abs(delta)
  const direction = Math.sign(delta)
  const step = Math.min(distance, Math.max(0, maxDistance))

  return {
    angle: normalizeAngle(current + direction * step),
    direction,
    arrived: step >= distance
  }
}
