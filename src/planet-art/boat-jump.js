import { Buf, N, T } from './engine.js'
import { characterSprite } from './character.js'

const clamp = n => Math.max(0, Math.min(1, n))

export function boatJumpPosition(progress) {
  const p = clamp(progress)

  // Prepare the jump at the edge of the deck.
  if (p < 0.15) {
    return {
      x: 76 + p / 0.15 * 13,
      y: 53,
      state: 'preparing'
    }
  }

  // Jump outwards before falling towards the water.
  if (p < 0.65) {
    const t = (p - 0.15) / 0.5

    return {
      x: 89 + t * 27,
      y: 53 + t * 35 - Math.sin(t * Math.PI) * 14,
      state: 'jumping'
    }
  }

  // Briefly enter the water before resurfacing.
  const t = (p - 0.65) / 0.35

  return {
    x: 116,
    y: 88 + Math.sin(t * Math.PI) * 8,
    state: 'swimming'
  }
}

function jumpingCharacter(progress) {
  const b = new Buf(14, 18)

  const tuck = progress > 0.35 &&
               progress < 0.55

  // Bent legs and boots.
  b.line(6, 12, tuck ? 9 : 5, 15, N.sil)
  b.line(9, 12, tuck ? 11 : 9, 15, N.rockL)

  b.rect(tuck ? 8 : 4, 15, 3, 2, N.space)
  b.rect(tuck ? 10 : 8, 15, 3, 2, N.space)

  // Compact olive jacket.
  b.ell(7, 10, 4, 4, N.pD)
  b.rect(7, 8, 3, 5, N.pL)

  // Backpack.
  b.ell(3, 10, 3, 4, N.wSh)
  b.rect(2, 8, 3, 4, N.earth)
  b.set(3, 9, N.skin)

  // Arms extended for balance.
  b.line(8, 8, 12, 5, N.pL)
  b.line(5, 8, 1, 6, N.pD)

  b.rect(12, 5, 2, 2, N.skin)
  b.rect(0, 5, 2, 2, N.skin)

  // Preserve the compact character's head.
  b.ell(8, 4, 4, 4, N.earth)
  b.ell(9, 5, 3, 3, N.skin)
  b.line(6, 2, 10, 2, N.wSh)

  b.set(11, 4, N.space)
  b.set(12, 6, N.skin)

  return b
}

function copySprite(target, sprite, cx, feetY) {
  const ox = Math.round(cx - sprite.w / 2)
  const oy = Math.round(feetY - sprite.h + 1)

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const colour = sprite.d[y * sprite.w + x]

      if (colour !== T) {
        target.set(ox + x, oy + y, colour)
      }
    }
  }
}

function paintSplash(target, progress) {
  if (progress < 0.63) return

  const age = clamp((progress - 0.63) / 0.37)

  // Fixed impact coordinates.
  const x = 116
  const y = 88

  // Water droplets follow outward arcs.
  for (let i = 0; i < 18; i++) {
    const direction = i % 2 ? 1 : -1
    const spread = 3 + i % 7

    const dx = direction * spread * age * 3
    const dy = -Math.sin(age * Math.PI) *
      (4 + i % 9)

    if ((i + Math.floor(age * 8)) % 4 !== 0) {
      target.set(
        Math.round(x + dx),
        Math.round(y + dy),
        i % 3 === 0 ? N.star : N.oL
      )
    }
  }

  // Expanding surface ripples.
  const radius = Math.round(4 + age * 17)

  for (let i = -radius; i <= radius; i++) {
    if (i % 3 !== 0) {
      target.set(x + i, y, N.oL)
    }

    if (i % 5 === 0) {
      target.set(x + i, y + 2, N.cloud)
    }
  }

  // Small underwater bubbles.
  for (let i = 0; i < 6; i++) {
    target.set(
      x - 5 + i * 2,
      y + Math.round((1 - age) * (4 + i)),
      N.cloud
    )
  }
}

export function paintBoatJump(target, progress) {
  const p = clamp(progress)
  const position = boatJumpPosition(p)

  let person

  if (position.state === 'preparing') {
    person = characterSprite(
      false,
      true,
      Math.floor(p * 24)
    )
  } else if (position.state === 'jumping') {
    person = jumpingCharacter(p)
  } else {
    person = characterSprite(
      true,
      true,
      Math.floor(p * 24)
    )
  }

  // The splash is anchored to the impact location.
  paintSplash(target, p)

  copySprite(
    target,
    person,
    position.x,
    position.y
  )
}
