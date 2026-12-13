import { N, bay } from './engine.js'

const MAX_BUBBLES = 100

const normalize = angle =>
  ((angle % 360) + 360) % 360

export function createBubbleTrail() {
  let bubbles = []
  let sequence = 0
  let accumulated = 0

  function update(seconds, angle, depth, active) {
    // Existing bubbles continue rising independently.
    for (const bubble of bubbles) {
      bubble.age += seconds
      bubble.depth -= bubble.speed * seconds
    }

    bubbles = bubbles.filter(bubble =>
      bubble.depth > 0 &&
      bubble.age < bubble.lifetime
    )

    if (!active || depth < 5) {
      accumulated = 0
      return
    }

    accumulated += seconds

    while (accumulated >= 0.045) {
      accumulated -= 0.045

      const id = sequence++

      bubbles.push({
        id,
        angle: normalize(
          angle + Math.sin(id * 2.4) * 1.1
        ),
        depth,
        age: 0,
        speed: 16 + (id * 7 % 22),
        lifetime: 3.5 + (id % 3) * 0.25,
        size: id % 5 === 0 ? 2 : 1
      })

      if (bubbles.length > MAX_BUBBLES) {
        bubbles.shift()
      }
    }
  }

  return {
    update,

    snapshot() {
      return bubbles.map(bubble => ({ ...bubble }))
    },

    clear() {
      bubbles = []
      accumulated = 0
    }
  }
}

// Convert each bubble's permanent world position
// into the current planetary camera coordinates.
export function paintBubbleTrail(
  B,
  bubbles,
  camera,
  cx,
  cy,
  radius,
  reduced = false
) {
  if (reduced) return

  for (const bubble of bubbles) {
    if (bubble.depth <= 0) continue

    const world = bubble.angle * Math.PI / 180

    const relative = Math.atan2(
      Math.sin(world - camera),
      Math.cos(world - camera)
    )

    if (Math.abs(relative) > 1.35) continue

    // Gentle lateral movement as the bubble rises.
    const drift =
      Math.sin(bubble.age * 4 + bubble.id) * 1.3

    const r = radius - 7 - bubble.depth

    const x =
      cx + r * Math.sin(relative) + drift

    const y =
      cy - r * Math.cos(relative)

    const px = Math.round(x)
    const py = Math.round(y)

    const fade = Math.max(
      0,
      (bubble.age / bubble.lifetime - 0.75) * 4
    )

    if (bay(px, py) < fade) continue

    B.set(px, py, N.oL)

    if (bubble.size > 1) {
      B.set(px + 1, py, N.oM)
      B.set(px, py - 1, N.cloud)
    }
  }
}
