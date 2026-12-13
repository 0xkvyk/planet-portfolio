import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Buf, PAL, T } from '../src/planet-art/engine.js'

import {
  celestialStarCount,
  starScreenX,
  paintCelestialStars
} from '../src/planet-art/celestial-stars.js'

function render(angle, now = 10000, reduced = false) {
  const buffer = new Buf(640, 360)

  paintCelestialStars(
    buffer,
    angle,
    now,
    { reduced }
  )

  return buffer
}

test('celestial world contains 967 persistent stars', () => {
  assert.equal(celestialStarCount(), 967)
})

test('star layers have no world boundary seam', () => {
  for (const repeats of [1, 2, 3, 4]) {
    assert.equal(
      starScreenX(800, 0, repeats, 640),
      starScreenX(800, 360, repeats, 640)
    )
  }
})

test('complete star field wraps seamlessly', () => {
  assert.deepEqual(
    render(0).d,
    render(360).d
  )
})

test('star positions are deterministic', () => {
  assert.deepEqual(
    render(135).d,
    render(135).d
  )
})

test('celestial movement reverses consistently', () => {
  const before = render(45).d.slice()

  render(180)
  render(270)

  assert.deepEqual(
    render(45).d,
    before
  )
})

test('different star layers move at different speeds', () => {
  const distant =
    starScreenX(800, 1, 1, 640)

  const nearby =
    starScreenX(800, 1, 4, 640)

  assert.notEqual(distant, nearby)
})

test('star field contains visible artwork', () => {
  assert.ok(
    render(45).d.some(pixel => pixel !== T)
  )
})

test('star colours remain within the existing palette', () => {
  for (const angle of [0, 45, 135, 225, 315]) {
    assert.ok(
      render(angle).d.every(
        pixel => pixel === T || pixel < PAL.length
      )
    )
  }
})

test('reduced motion suppresses star twinkling', () => {
  assert.deepEqual(
    render(45, 1000, true).d,
    render(45, 5000, true).d
  )
})

test('stars move continuously across small angle changes', () => {
  for (const repeats of [1, 2, 3, 4]) {
    const before = starScreenX(800, 45, repeats, 640)
    const after = starScreenX(800, 45.01, repeats, 640)

    assert.ok(Math.abs(after - before) < 1)
  }
})
