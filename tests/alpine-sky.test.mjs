import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  alpineSkyPixel,
  createAlpineSky
} from '../src/planet-art/alpine-sky.js'

test('extended Alpine sky has sufficient camera coverage', () => {
  const sky = createAlpineSky(400, 240, 140)

  assert.equal(sky.length, 400 * 380 * 3)
})

test('the night sky remains consistent between frames', () => {
  assert.deepEqual(
    alpineSkyPixel(120, -40, 400, 240),
    alpineSkyPixel(120, -40, 400, 240)
  )
})

test('galactic colours remain valid RGB values', () => {
  for (let y = -140; y < 240; y += 5) {
    for (let x = 0; x < 400; x += 5) {
      const colour = alpineSkyPixel(
        x, y, 400, 240
      )

      for (const channel of colour) {
        assert.ok(Number.isInteger(channel))
        assert.ok(channel >= 0 && channel <= 255)
      }
    }
  }
})

test('the extended sky contains varying stellar colours', () => {
  const colours = new Set()

  for (let x = 0; x < 400; x++) {
    colours.add(
      alpineSkyPixel(x, -40, 400, 240).join(',')
    )
  }

  assert.ok(colours.size > 10)
})
