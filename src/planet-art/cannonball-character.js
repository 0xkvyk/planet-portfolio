import { N, bay, blit } from './engine.js'

import {
  jumpingCharacterSprite
} from './character.js'

import {
  cannonballState
} from './cannonball.js'

function underwaterColour(colour, x, y, depth) {
  const intensity = Math.min(0.65, depth / 65)

  if (bay(x, y) >= intensity) {
    return colour
  }

  if (
    colour === N.space ||
    colour === N.shadow ||
    colour === N.earth ||
    colour === N.wSh
  ) {
    return N.oD
  }

  if (
    colour === N.skin ||
    colour === N.core ||
    colour === N.flame
  ) {
    return N.oL
  }

  return N.oM
}

export function cannonballPose(state) {
  if (state.tuck >= 0.8) {
    return 'cannonball'
  }

  if (state.tuck >= 0.4) {
    return 'recovery'
  }

  return 'resurfacing'
}

export function paintCannonballCharacter(
  B,
  surfaceX,
  surfaceY,
  elapsed,
  availableDepth = 42,
  facingLeft = false,
  reduced = false
) {
  const state = cannonballState(
    elapsed,
    availableDepth
  )

  if (state.finished) {
    return state
  }

  const sprite = jumpingCharacterSprite(
    cannonballPose(state)
  )

  const rotation = reduced
    ? 0
    : state.rotation * (facingLeft ? -1 : 1)

  const target = {
    set(x, y, colour) {
      const submerged = y >= surfaceY

      B.set(
        x,
        y,
        submerged
          ? underwaterColour(
              colour,
              Math.floor(x),
              Math.floor(y),
              Math.max(0, y - surfaceY)
            )
          : colour
      )
    }
  }

  blit(
    target,
    sprite,
    surfaceX,
    surfaceY + state.depth,
    rotation,
    {
      ax: sprite.w / 2,
      ay: sprite.h - 1,
      flip: facingLeft
    }
  )

  return state
}
