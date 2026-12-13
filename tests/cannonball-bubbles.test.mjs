import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  createBubbleTrail
} from '../src/planet-art/cannonball-bubbles.js'

test('submerged character releases bubbles', () => {
  const trail = createBubbleTrail()

  trail.update(0.1, 220, 85, true)

  assert.ok(trail.snapshot().length > 0)
})

test('bubbles retain their original world position', () => {
  const trail = createBubbleTrail()

  trail.update(0.1, 220, 85, true)

  const original = trail.snapshot()[0]

  trail.update(0.1, 230, 70, true)

  assert.equal(
    trail.snapshot()[0].angle,
    original.angle
  )
})

test('bubbles independently rise towards the surface', () => {
  const trail = createBubbleTrail()

  trail.update(0.1, 220, 85, true)

  const before = trail.snapshot()[0].depth

  trail.update(0.1, 220, 85, false)

  assert.ok(trail.snapshot()[0].depth < before)
})

test('bubbles remain after the swimmer resurfaces', () => {
  const trail = createBubbleTrail()

  trail.update(0.1, 220, 85, true)
  trail.update(0.1, 220, 0, false)

  assert.ok(trail.snapshot().length > 0)
})

test('expired bubbles disappear automatically', () => {
  const trail = createBubbleTrail()

  trail.update(0.1, 220, 85, true)
  trail.update(10, 220, 0, false)

  assert.equal(trail.snapshot().length, 0)
})

test('bubble collection remains bounded', () => {
  const trail = createBubbleTrail()

  for (let i = 0; i < 1000; i++) {
    trail.update(0.01, 220, 85, true)
  }

  assert.ok(trail.snapshot().length <= 100)
})

test('normal swimming does not generate cannonball bubbles', () => {
  const trail = createBubbleTrail()

  trail.update(1, 220, 0, false)

  assert.equal(trail.snapshot().length, 0)
})
