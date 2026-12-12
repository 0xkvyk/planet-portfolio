import { N, T } from './engine.js'
import { doorwayCharacter } from './doorway-character.js'

export const HOUSE_ANGLE = 24
export const HOUSE_DOOR_OFFSET = 10
export const HOUSE_DOOR_HEIGHT = 20

export const HOUSE_STATES = {
  outside: 'outside',
  opening: 'opening',
  entering: 'entering',
  closing: 'closing',
  inside: 'inside',
  exitOpening: 'exitOpening',
  exiting: 'exiting',
  exitClosing: 'exitClosing'
}

export function doorAngle(radius) {
  return HOUSE_ANGLE +
    Math.asin(HOUSE_DOOR_OFFSET / radius) * 180 / Math.PI
}

export function angularDistance(a, b) {
  return Math.abs(((a - b + 540) % 360) - 180)
}

export function nearHouseDoor(angle, radius) {
  return angularDistance(angle, doorAngle(radius)) <= 3.5
}

export function drawHouseDoor(
  house,
  openness = 0,
  transition = null
) {
  const p = Math.max(0, Math.min(1, openness))

  const left = 28
  const right = 43
  const top = 35
  const bottom = 55

  // Clear the original narrow door.
  house.rect(27, 35, 17, 21, N.sil)

  // Recessed wooden entrance.
  house.rect(left, top, 15, 21, N.earth)
  house.rect(left + 1, top + 1, 13, 20, N.space)

  // Warm interior walls.
  house.rect(30, 37, 11, 17, N.wSh)
  house.rect(31, 38, 9, 15, N.earth)

  // Light from inside the house.
  house.rect(32, 40, 7, 13, N.dune)
  house.rect(33, 43, 5, 10, N.tent)

  // Floorboards leading into the house.
  house.rect(29, 50, 13, 5, N.wSh)
  house.line(29, 52, 41, 52, N.skin)
  house.line(29, 54, 41, 54, N.dune)
  house.line(35, 50, 35, 54, N.earth)

  // Character occupies the house's local coordinate system.
  if (transition) {
    const progress = Math.max(
      0,
      Math.min(1, transition.progress)
    )

    const depth = transition.exiting
      ? 1 - progress
      : progress

    const person = doorwayCharacter(
      transition.exiting ? 'front' : 'rear',
      Math.floor(progress * 12),
      false
    )

    // Move along the interior floor rather than
    // moving upward in screen coordinates.
    const px = Math.round(
      35 - person.w / 2
    )

    const py = Math.round(
      bottom - person.h + 1 - depth * 6
    )

    for (let y = 0; y < person.h; y++) {
      for (let x = 0; x < person.w; x++) {
        const destinationX = px + x
        const destinationY = py + y
        const colour = person.d[y * person.w + x]

        if (colour === T) continue

        // Actual architectural clipping:
        // the character is visible only through the opening.
        if (
          destinationX > left &&
          destinationX < right - 1 &&
          destinationY > top &&
          destinationY <= bottom
        ) {
          house.set(
            destinationX,
            destinationY,
            colour
          )
        }
      }
    }
  }

  // Foreground lintel and door jambs conceal interior pixels.
  house.rect(left, top, 15, 2, N.earth)
  house.rect(left, top, 1, 21, N.wSh)
  house.rect(right - 1, top, 1, 21, N.earth)

  house.line(left, top, right - 1, top, N.skin)

  // Wooden threshold.
  house.rect(left, bottom, 15, 1, N.skin)

  // Swinging wooden door panel.
  const width = Math.round(
    13 * Math.cos(p * Math.PI / 2)
  )

  if (width > 0) {
    house.rect(
      left + 1,
      top + 2,
      width,
      18,
      N.wSh
    )

    house.rect(
      left + 1,
      top + 2,
      1,
      18,
      N.brick
    )

    for (let x = 3; x < width; x += 3) {
      house.line(
        left + x,
        top + 3,
        left + x,
        bottom - 1,
        N.earth
      )
    }

    if (width >= 5) {
      house.rect(
        left + 3,
        top + 4,
        width - 3,
        5,
        N.earth
      )

      house.rect(
        left + 3,
        top + 11,
        width - 3,
        6,
        N.earth
      )
    }

    // Brass handle.
    house.set(
      left + width,
      top + 11,
      N.flame
    )
  }

  return house
}
