import { Buf, N, T } from './engine.js'

const clamp = n => Math.max(0, Math.min(1, n))
const smooth = n => n * n * (3 - 2 * n)

export function paragliderPosition(progress) {
  const p = clamp(progress)

  if (p < 0.15) {
    // Prepare the canopy at the summit.
    return {
      x: 39,
      y: 39,
      canopy: smooth(p / 0.15),
      swing: 0
    }
  }

  if (p > 0.85) {
    // Touch down and pack the equipment.
    return {
      x: 39,
      y: 83,
      canopy: 1,
      swing: 0
    }
  }

  const t = (p - 0.15) / 0.70

  return {
    x: 39 + Math.sin(t * Math.PI) * 42,
    y: 39 + 44 * smooth(t)
      - Math.sin(t * Math.PI) * 7,
    canopy: 1,
    swing: Math.sin(t * Math.PI * 4) * 2
  }
}

export function paragliderSprite(progress) {
  const b = new Buf(55, 43)
  const position = paragliderPosition(progress)
  const spread = position.canopy
  const swing = Math.round(position.swing)

  const cx = 27 + swing

  // Compact head with the existing brown hair.
  b.ell(cx, 26, 4, 4, N.wSh)
  b.ell(cx, 26, 3, 3, N.skin)
  b.ell(cx - 1, 24, 3, 2, N.earth)

  b.set(cx + 2, 26, N.space)
  b.set(cx + 3, 27, N.skin)

  // Olive jacket and backpack.
  b.ell(cx - 4, 32, 3, 4, N.earth)
  b.rect(cx - 5, 30, 3, 4, N.skin)

  b.ell(cx, 32, 4, 5, N.pD)
  b.rect(cx - 2, 29, 4, 6, N.pL)

  // Harness and metallic buckles.
  b.line(cx - 3, 30, cx + 2, 35, N.wSh)
  b.line(cx + 3, 30, cx - 2, 35, N.earth)
  b.rect(cx - 3, 35, 7, 2, N.earth)
  b.set(cx + 2, 35, N.star)

  // Legs extend before landing.
  const landing = progress > 0.78 ||
                  progress < 0.15

  if (landing) {
    b.line(cx - 2, 36, cx - 2, 40, N.sil)
    b.line(cx + 2, 36, cx + 2, 40, N.rock)
    b.rect(cx - 3, 40, 3, 2, N.space)
    b.rect(cx + 1, 40, 3, 2, N.space)
  } else {
    // Relaxed seated flying posture.
    b.line(cx - 2, 35, cx + 3, 38, N.sil)
    b.line(cx + 3, 38, cx + 1, 41, N.rockL)
    b.line(cx + 2, 35, cx + 7, 38, N.rock)
    b.line(cx + 7, 38, cx + 5, 41, N.sil)
    b.rect(cx, 40, 3, 2, N.space)
    b.rect(cx + 4, 40, 3, 2, N.space)
  }

  if (spread < 0.05) return b

  // Hands holding the brake toggles.
  const handL = [cx - 7, 24]
  const handR = [cx + 7, 24]

  b.line(cx - 3, 30, ...handL, N.pD)
  b.line(cx + 3, 30, ...handR, N.pL)

  b.rect(handL[0], handL[1], 2, 2, N.skin)
  b.rect(handR[0], handR[1], 2, 2, N.skin)

  const halfWidth = Math.max(
    2, Math.round(24 * spread)
  )

  // Suspension lines connect the fabric canopy
  // to the hands and harness.
  for (let i = 0; i < 4; i++) {
    const offset = Math.round(
      halfWidth * (0.3 + i * 0.22)
    )

    b.line(27 - offset, 10,
      handL[0], handL[1], N.rockL)

    b.line(27 + offset, 10,
      handR[0], handR[1], N.cloud)
  }

  // Curved, inflated fabric canopy.
  for (let x = -halfWidth; x <= halfWidth; x++) {
    const u = x / halfWidth

    const top = Math.round(
      2 + 7 * u * u
    )

    const bottom = Math.round(
      top + 4 + 3 * (1 - u * u)
    )

    for (let y = top; y <= bottom; y++) {
      let colour = N.fire

      if (y === top) colour = N.flame
      if (y === top + 1) colour = N.core
      if (y === bottom) colour = N.brick
      if (y === bottom - 1) colour = N.tent

      // Individual fabric cells.
      if ((x + halfWidth) % 5 === 0 &&
          y > top + 1 && y < bottom) {
        colour = N.tent
      }

      // Cream accent stripe.
      if (Math.abs(u) > 0.45 &&
          Math.abs(u) < 0.60 &&
          y < bottom) {
        colour = N.core
      }

      b.set(27 + x, y, colour)
    }
  }

  return b
}

export function paintParaglider(
  target,
  progress,
  mountainCentre,
  mountainBase
) {
  const position = paragliderPosition(progress)
  const sprite = paragliderSprite(progress)

  const ox = Math.round(
    mountainCentre + position.x - 39 - sprite.w / 2
  )

  const oy = Math.round(
    mountainBase + position.y - 83 - sprite.h + 2
  )

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const colour = sprite.d[y * sprite.w + x]

      if (colour !== T) {
        target.set(ox + x, oy + y, colour)
      }
    }
  }

  return target
}
