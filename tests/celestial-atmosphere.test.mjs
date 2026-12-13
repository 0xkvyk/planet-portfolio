import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  celestialAtmosphere,
  celestialCoordinates,
  normalizeSkyAngle
} from '../src/planet-art/celestial-atmosphere.js'

test('world angles normalize consistently', () => {
  assert.equal(normalizeSkyAngle(360), 0)
  assert.equal(normalizeSkyAngle(-90), 270)
  assert.equal(normalizeSkyAngle(720), 0)
})

test('sky has no seam at the world boundary', () => {
  assert.deepEqual(
    celestialAtmosphere(0),
    celestialAtmosphere(360)
  )
})

test('sky remains continuous across repeated rotations', () => {
  assert.deepEqual(
    celestialAtmosphere(135),
    celestialAtmosphere(855)
  )
})

test('all four regions have distinct atmospheric colours', () => {
  const colours = [45, 135, 225, 315].map(angle =>
    JSON.stringify(celestialAtmosphere(angle).colour)
  )

  assert.equal(new Set(colours).size, 4)
})

test('aurora is strongest around the mountains', () => {
  assert.ok(
    celestialAtmosphere(135).aurora >
    celestialAtmosphere(45).aurora
  )

  assert.ok(
    celestialAtmosphere(135).aurora >
    celestialAtmosphere(225).aurora
  )
})

test('ocean has the strongest horizon illumination', () => {
  const ocean = celestialAtmosphere(225).glow

  for (const angle of [45, 135, 315]) {
    assert.ok(
      ocean > celestialAtmosphere(angle).glow
    )
  }
})

test('atmospheric colours change gradually', () => {
  let previous = celestialAtmosphere(0)

  for (let angle = 0.5; angle <= 360; angle += 0.5) {
    const current = celestialAtmosphere(angle)

    for (let i = 0; i < 3; i++) {
      assert.ok(
        Math.abs(
          current.colour[i] - previous.colour[i]
        ) < 1
      )

      assert.ok(
        Math.abs(
          current.nebula[i] - previous.nebula[i]
        ) < 1
      )
    }

    assert.ok(
      Math.abs(current.aurora - previous.aurora) < 0.02
    )

    previous = current
  }
})

test('celestial coordinates remain continuous at 360 degrees', () => {
  assert.deepEqual(
    celestialCoordinates(0),
    celestialCoordinates(360)
  )
})

test('celestial coordinates remain on a continuous circle', () => {
  for (let angle = 0; angle <= 360; angle++) {
    const { x, y } = celestialCoordinates(angle)

    assert.ok(
      Math.abs(Math.hypot(x, y) - 1) < 0.000001
    )
  }
})

test('atmospheric properties remain within valid ranges', () => {
  for (let angle = 0; angle < 360; angle++) {
    const atmosphere = celestialAtmosphere(angle)

    for (const colour of [
      ...atmosphere.colour,
      ...atmosphere.nebula
    ]) {
      assert.ok(colour >= 0 && colour <= 255)
    }

    assert.ok(
      atmosphere.aurora >= 0 &&
      atmosphere.aurora <= 1
    )

    assert.ok(
      atmosphere.glow >= 0 &&
      atmosphere.glow <= 1
    )
  }
})
