import assert from 'node:assert/strict'
import { test } from 'node:test'
import { boatJumpPosition } from '../src/planet-art/boat-jump.js'

test('boat jump starts on the deck', () => {
  const start = boatJumpPosition(0)

  assert.equal(start.x, 76)
  assert.equal(start.y, 53)
  assert.equal(start.state, 'preparing')
})

test('the character jumps outwards beyond the hull', () => {
  const air = boatJumpPosition(0.5)

  assert.ok(air.x > 100)
  assert.equal(air.state, 'jumping')
})

test('the character returns to the water surface', () => {
  const landing = boatJumpPosition(1)

  assert.equal(landing.x, 116)
  assert.equal(landing.y, 88)
  assert.equal(landing.state, 'swimming')
})

test('the jump trajectory remains continuous', () => {
  for (let i = 1; i <= 1000; i++) {
    const previous = boatJumpPosition((i - 1) / 1000)
    const current = boatJumpPosition(i / 1000)

    assert.ok(
      Math.hypot(
        current.x - previous.x,
        current.y - previous.y
      ) < 1
    )
  }
})
