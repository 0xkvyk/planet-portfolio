import { N } from './engine.js'

export const STREET_LAYOUT = {
  start: 3,
  end: 88,
  downtownStart: 49,
  downtownEnd: 86,
  pavementDepth: 4,
  roadDepth: 9
}

const radians = n => n * Math.PI / 180

export function streetProfile(angle) {
  const a = ((angle % 360) + 360) % 360

  if (a < STREET_LAYOUT.start ||
      a > STREET_LAYOUT.end) {
    return null
  }

  const downtown =
    a >= STREET_LAYOUT.downtownStart &&
    a <= STREET_LAYOUT.downtownEnd

  return {
    downtown,
    pavement: STREET_LAYOUT.pavementDepth,
    road: downtown ? STREET_LAYOUT.roadDepth : 0
  }
}

export function paintModernStreet(
  B,
  cameraAngle,
  cx,
  cy,
  radius
) {
  // Draw along the existing planet curvature.
  const step = 180 / (Math.PI * radius * 2)

  function pixel(angle, depth, colour) {
    const a = radians(angle) - cameraAngle
    const r = radius - depth

    if (Math.cos(a) < 0) return

    const x = Math.round(cx + Math.sin(a) * r)
    const y = Math.round(cy - Math.cos(a) * r)

    if (
      x >= 0 && x < B.w &&
      y >= 0 && y < B.h
    ) {
      B.set(x, y, colour)
    }
  }

  for (
    let angle = STREET_LAYOUT.start;
    angle <= STREET_LAYOUT.end;
    angle += step
  ) {
    const profile = streetProfile(angle)

    if (!profile) continue

    const distance = radians(angle) * radius
    const seam = Math.floor(distance) % 9 === 0

    // Clean outer pavement edge.
    pixel(angle, 0, N.rockL)

    // Concrete pedestrian slabs.
    for (let depth = 1; depth <= 3; depth++) {
      pixel(
        angle,
        depth,
        seam ? N.sil : N.rock
      )
    }

    // Lower pavement trim.
    pixel(angle, 4, N.sil)

    if (!profile.downtown) continue

    // Restrained charcoal roadway.
    for (let depth = 5; depth <= 13; depth++) {
      pixel(
        angle,
        depth,
        N.dusk
      )
    }

    // Subtle dashed road markings.
    if (Math.floor(distance) % 18 < 7) {
      pixel(angle, 9, N.skin)
    }

    // Lower road boundary.
    pixel(angle, 14, N.sil)
  }

  // Two compact pedestrian crossings.
  for (const crossing of [49, 79]) {
    for (let offset = -2; offset <= 2; offset += 0.15) {
      const angle = crossing + offset

      if (
        Math.floor((offset + 2) * 3) % 2 !== 0
      ) continue

      for (let depth = 5; depth <= 13; depth++) {
        pixel(angle, depth, N.rockL)
      }
    }
  }
}
