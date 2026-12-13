function hash(seed) {
  const n = Math.sin(seed * 127.1 + 311.7)
    * 43758.5453

  return n - Math.floor(n)
}

const clamp = n => Math.max(0, Math.min(1, n))

export function meteorState(time, width, height) {
  const interval = 24000
  const cycle = Math.floor(time / interval)

  const delay = 3000 + hash(cycle + 12) * 14000
  const duration = 750 + hash(cycle + 23) * 450

  const elapsed = time % interval - delay

  if (elapsed < 0 || elapsed >= duration) {
    return null
  }

  const p = elapsed / duration

  const startX =
    width * (0.12 + hash(cycle + 41) * 0.42)

  const startY =
    -height * (0.12 + hash(cycle + 52) * 0.12)

  const travel = width * 0.27

  const brightness =
    Math.sin(p * Math.PI)

  return {
    x: startX + travel * p,
    y: startY + travel * p * 0.32,
    dx: 1,
    dy: 0.32,
    length: 14 + brightness * 16,
    brightness
  }
}

export function celestialPixel(
  x,
  y,
  colour,
  meteor
) {
  if (!meteor) return colour

  const dx = meteor.x - x
  const dy = meteor.y - y

  const length = Math.hypot(
    meteor.dx,
    meteor.dy
  )

  const ux = meteor.dx / length
  const uy = meteor.dy / length

  const along = dx * ux + dy * uy

  const across = Math.abs(
    dx * uy - dy * ux
  )

  if (
    along < -1 ||
    along > meteor.length ||
    across > 1.4
  ) {
    return colour
  }

  // A bright head followed by a tapered fading trail.
  const fade = clamp(
    1 - Math.max(0, along) / meteor.length
  )

  const strength =
    Math.pow(fade, 1.7) *
    meteor.brightness *
    Math.max(0, 1 - across / 1.4)

  const head = along < 2

  const light = head
    ? [255, 249, 230]
    : [169, 192, 225]

  return colour.map((channel, i) =>
    Math.min(
      255,
      Math.round(
        channel + (light[i] - channel) * strength
      )
    )
  )
}
