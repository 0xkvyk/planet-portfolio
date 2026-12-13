import { Buf, N, T } from './engine.js'
import { characterSprite } from './character.js'
import { CHAMBER } from './amber-chamber.js'

const clamp = n => Math.max(0, Math.min(1, n))

export function amberExaminationSprite(
  progress = 0,
  writing = false
) {
  const b = new Buf(24, 18)
  const p = clamp(progress)

  const sweep = Math.round(
    Math.sin(p * Math.PI * 6)
  )

  // Kneeling legs and boots.
  b.poly([
    [11, 11], [15, 12],
    [17, 15], [13, 16],
    [9, 16]
  ], N.sil)

  b.rect(13, 15, 5, 2, N.space)
  b.line(13, 15, 16, 15, N.rockL)

  // Forward knee.
  b.poly([
    [10, 11], [7, 13],
    [7, 16], [12, 16]
  ], N.rock)

  b.rect(6, 15, 5, 2, N.space)

  // Olive jacket.
  b.poly([
    [9, 6], [14, 7],
    [16, 11], [13, 14],
    [7, 12]
  ], N.pD)

  b.rect(10, 8, 4, 4, N.pL)

  // Backpack.
  b.ell(16, 9, 3, 4, N.wSh)
  b.rect(15, 7, 4, 5, N.earth)
  b.rect(16, 9, 2, 2, N.skin)

  // Head facing the amber on the left.
  b.ell(10, 4, 4, 4, N.earth)
  b.ell(9, 5, 3, 3, N.skin)

  b.line(8, 1, 12, 1, N.wSh)
  b.set(7, 4, N.space)
  b.set(6, 5, N.skin)

  // Headlamp strap and illuminated lens.
  b.line(7, 3, 13, 3, N.sil)
  b.rect(5, 2, 3, 3, N.rockL)
  b.set(5, 3, N.core)
  b.set(6, 3, N.flame)

  if (!writing) {
    // Arm holding the magnifying glass.
    const hx = 5
    const hy = 10 + sweep

    b.line(10, 8, hx, hy, N.pD)
    b.line(11, 8, hx + 1, hy, N.pL)

    b.rect(hx, hy, 2, 2, N.skin)

    // Magnifying glass handle.
    b.line(hx, hy, 3, hy - 3, N.earth)
    b.line(hx + 1, hy, 4, hy - 3, N.rockL)

    // Circular brass frame.
    b.ell(3, hy - 5, 3, 3, N.earth)
    b.ell(3, hy - 5, 2, 2, N.oM)

    // Glass reflections.
    b.set(2, hy - 6, N.cloud)
    b.set(3, hy - 7, N.star)
    b.set(4, hy - 4, N.oL)

    // Supporting arm.
    b.line(12, 9, 8, 14, N.pD)
    b.rect(7, 14, 3, 2, N.skin)

  } else {
    // Open research notebook.
    b.poly([
      [1, 10], [6, 11],
      [6, 16], [1, 15]
    ], N.earth)

    b.poly([
      [6, 11], [11, 10],
      [11, 15], [6, 16]
    ], N.wSh)

    b.rect(2, 11, 4, 4, N.core)
    b.rect(7, 11, 4, 4, N.flame)

    b.line(6, 11, 6, 16, N.earth)

    // Handwritten field notes.
    b.line(3, 12, 5, 12, N.skin)
    b.line(3, 14, 5, 14, N.earth)
    b.line(8, 12, 10, 12, N.skin)

    // Writing arm and pencil.
    b.line(12, 8, 9, 11 + sweep, N.pL)
    b.rect(8, 10 + sweep, 2, 2, N.skin)

    b.line(
      9, 10 + sweep,
      7, 13 + sweep,
      N.earth
    )

    b.set(7, 13 + sweep, N.space)
  }

  return b
}

export function cavernWalkPosition(
  progress,
  returning = false
) {
  const p = clamp(progress)

  const start = CHAMBER.entranceX
  const end = CHAMBER.amberX + 16

  const x = returning
    ? end + (start - end) * p
    : start + (end - start) * p

  // Follow the existing floor contour:
  // floor at x=45 is y=86, and x=67 is y=87.
  const floor = 86 + clamp((x - 45) / 22)

  return {
    x,
    y: floor,
    facingLeft: !returning
  }
}

function copySprite(
  B, sprite, cx, feetY,
  flip = false, anchorX = sprite.w / 2
) {
  const ox = Math.round(cx - anchorX)
  const oy = Math.round(feetY - sprite.h + 1)

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const sx = flip ? sprite.w - 1 - x : x
      const colour = sprite.d[y * sprite.w + sx]

      if (colour !== T) {
        B.set(ox + x, oy + y, colour)
      }
    }
  }
}

export function paintAmberDiscovery(
  B,
  entranceX,
  entranceY,
  state,
  progress,
  reduced = false
) {
  const p = clamp(progress)

  // Match the existing chamber placement exactly.
  const originX = entranceX - CHAMBER.entranceX
  const originY = entranceY + 3

  const returning = state === 'returningToRope'

  const walking =
    state === 'exploringCavern' ||
    returning

  const position = cavernWalkPosition(
    walking ? p : 1,
    returning
  )

  const x = originX + position.x
  const y = originY + position.y

  if (walking) {
    const sprite = characterSprite(
      false,
      true,
      reduced ? 0 : Math.floor(p * 12)
    )

    copySprite(
      B, sprite, x, y,
      position.facingLeft
    )

    // Headlamp travels with the character.
    B.set(
      Math.round(x + (returning ? 3 : -3)),
      Math.round(y - 14),
      N.core
    )

    return
  }

  const writing =
    state === 'recordingDiscovery' ||
    state === 'readingJournal'

  const sprite = amberExaminationSprite(
    reduced ? 0 : p,
    writing
  )

  // Anchor to the character, not the extended tool.
  copySprite(B, sprite, x, y, false, 12)

  // Small highlights on the amber specimen.
  // The specimen itself never moves or changes size.
  if (!writing && !reduced) {
    const ax = originX + CHAMBER.amberX
    const ay = originY + CHAMBER.amberY

    const sparkle = Math.floor(p * 12) % 3

    B.set(ax - 5, ay - 10 + sparkle, N.core)
    B.set(ax + 6, ay - 5 - sparkle, N.flame)

    if (p > 0.65 && p < 0.85) {
      B.set(ax + 7, ay - 8, N.star)
    }
  }
}
