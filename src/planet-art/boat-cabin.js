import { N, T } from './engine.js'
import { characterSprite } from './character.js'
import { doorwayCharacter } from './doorway-character.js'

const clamp = n => Math.max(0, Math.min(1, n))

function paintSprite(target, sprite, cx, feetY, flip, clip) {
  const ox = Math.round(cx - sprite.w / 2)
  const oy = Math.round(feetY - sprite.h + 1)

  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const sx = flip ? sprite.w - 1 - x : x
      const colour = sprite.d[y * sprite.w + sx]

      const px = ox + x
      const py = oy + y

      if (colour === T) continue
      if (clip && !clip(px, py)) continue

      target.set(px, py, colour)
    }
  }
}

export function paintBoatCabin(
  boat,
  state,
  progress = 0,
  reduced = false
) {
  const p = clamp(progress)

  let door = 0

  if (state === 'opening') door = p
  if (state === 'entering') door = 1
  if (state === 'closing') door = 1 - p
  if (state === 'exitOpening') door = p
  if (state === 'exiting') door = 1
  if (state === 'exitClosing') door = 1 - p

  // Recessed cabin doorway.
  boat.rect(40, 35, 12, 18, N.earth)
  boat.rect(41, 36, 10, 17, N.space)

  // Warm interior.
  boat.rect(42, 37, 8, 16, N.wSh)
  boat.rect(43, 39, 6, 12, N.tent)
  boat.rect(44, 41, 4, 9, N.flame)

  // Floor and threshold.
  boat.line(41, 52, 50, 52, N.skin)

  // Closed or swinging door.
  const doorWidth = Math.round(10 * (1 - door))

  if (doorWidth > 0) {
    boat.rect(41, 36, doorWidth, 17, N.wSh)

    if (doorWidth >= 5) {
      boat.rect(43, 38, doorWidth - 3, 6, N.skin)
      boat.rect(43, 46, doorWidth - 3, 5, N.earth)
    }

    boat.set(40 + doorWidth, 46, N.flame)
  }

  // Character walking across the deck.
  if (state === 'walking' || state === 'returning') {
    const returning = state === 'returning'
    const x = returning ? 46 + p * 30 : 76 - p * 30

    const frame = reduced
      ? 0
      : Math.floor(p * 16)

    const person = characterSprite(false, true, frame)

    paintSprite(boat, person, x, 53, !returning)
  }

  // Brief recovery after climbing out of the water.
  if (state === 'recovering') {
    const person = characterSprite(false, false, 0)

    paintSprite(boat, person, 76, 53, true)

    if (!reduced) {
      for (let i = 0; i < 5; i++) {
        const age = (p + i * 0.19) % 1

        boat.set(
          Math.round(70 + i * 2),
          Math.round(44 + age * 14),
          i % 2 ? N.cloud : N.oL
        )
      }
    }
  }

  // Reach for the cabin handle.
  if (state === 'opening') {
    paintSprite(
      boat,
      doorwayCharacter('rear', 0, true),
      46,
      53,
      false
    )
  }

  // Enter and exit using the doorway's local coordinates.
  if (state === 'entering' || state === 'exiting') {
    const exiting = state === 'exiting'
    const depth = exiting ? 1 - p : p

    const person = doorwayCharacter(
      exiting ? 'front' : 'rear',
      reduced ? 0 : Math.floor(p * 8)
    )

    paintSprite(
      boat,
      person,
      46,
      53 - depth * 3,
      false,
      (x, y) => x >= 41 && x <= 50 &&
                y >= 36 && y <= 53
    )
  }

  // Keep the character behind the door while it closes.
  if (state === 'closing' && doorWidth < 10) {
    const person = doorwayCharacter('rear', 0)

    paintSprite(
      boat,
      person,
      46,
      50,
      false,
      (x, y) =>
        x >= 41 + doorWidth &&
        x <= 50 &&
        y >= 36 &&
        y <= 52
    )
  }

  // Foreground doorway frame.
  boat.rect(40, 35, 12, 1, N.earth)
  boat.rect(40, 35, 1, 18, N.wSh)
  boat.rect(51, 35, 1, 18, N.earth)

  return boat
}
