export const MAX_DIVE_CAMERA_OFFSET = 24

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

export function createDiveCamera() {
  let offset = 0
  let velocity = 0

  function update(
    seconds,
    depth,
    reduced = false
  ) {
    if (
      !Number.isFinite(seconds) ||
      seconds <= 0
    ) return offset

    const target = reduced
      ? 0
      : clamp(
          Math.max(0, depth) * 0.6,
          0,
          MAX_DIVE_CAMERA_OFFSET
        )

    // A damped spring follows the swimmer smoothly.
    const stiffness = 49
    const damping = 14

    let remaining = Math.min(seconds, 0.1)

    while (remaining > 0) {
      const dt = Math.min(remaining, 1 / 120)

      const acceleration =
        stiffness * (target - offset) -
        damping * velocity

      velocity += acceleration * dt
      offset += velocity * dt

      if (offset < 0) {
        offset = 0
        velocity = 0
      }

      if (offset > MAX_DIVE_CAMERA_OFFSET) {
        offset = MAX_DIVE_CAMERA_OFFSET
        velocity = 0
      }

      remaining -= dt
    }

    // Settle at the exact original camera position.
    if (
      target === 0 &&
      offset < 0.05 &&
      Math.abs(velocity) < 0.1
    ) {
      offset = 0
      velocity = 0
    }

    return offset
  }

  return {
    update,

    snapshot() {
      return {
        offset,
        velocity
      }
    },

    reset() {
      offset = 0
      velocity = 0
    }
  }
}
