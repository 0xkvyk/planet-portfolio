import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  meteorState,
  celestialPixel
} from '../src/planet-art/celestial-effects.js'

test('meteors appear only briefly during each cycle', () => {
  let visible = 0

  for (let time = 0; time < 24000; time += 10) {
    if (meteorState(time, 400, 240)) {
      visible += 10
    }
  }

  assert.ok(visible >= 700)
  assert.ok(visible <= 1300)
})

test('meteor positions are deterministic', () => {
  for (let time = 0; time < 24000; time += 100) {
    assert.deepEqual(
      meteorState(time, 400, 240),
      meteorState(time, 400, 240)
    )
  }
})

test('celestial effects preserve the sky when no meteor exists', () => {
  const original = [10, 15, 24]

  assert.deepEqual(
    celestialPixel(100, 30, original, null),
    original
  )
})

test('meteor highlights use valid RGB values', () => {
  const meteor = {
    x: 100,
    y: 50,
    dx: 1,
    dy: 0.32,
    length: 30,
    brightness: 1
  }

  const colour = celestialPixel(
    100, 50, [10, 15, 24], meteor
  )

  assert.ok(colour[0] > 10)

  for (const channel of colour) {
    assert.ok(Number.isInteger(channel))
    assert.ok(channel >= 0 && channel <= 255)
  }
})

test('meteors do not modify unrelated sky pixels', () => {
  const original = [10, 15, 24]

  const meteor = {
    x: 100,
    y: 50,
    dx: 1,
    dy: 0.32,
    length: 30,
    brightness: 1
  }

  assert.deepEqual(
    celestialPixel(300, 200, original, meteor),
    original
  )
})
