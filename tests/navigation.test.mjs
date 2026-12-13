import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  normalizeAngle,
  shortestDelta,
  navigationStep
} from '../src/navigation.js'

test('world angles wrap correctly', () => {
  assert.equal(normalizeAngle(360), 0)
  assert.equal(normalizeAngle(-10), 350)
  assert.equal(normalizeAngle(370), 10)
})

test('navigation takes the shortest clockwise route', () => {
  assert.equal(shortestDelta(350, 10), 20)
})

test('navigation takes the shortest anticlockwise route', () => {
  assert.equal(shortestDelta(10, 350), -20)
})

test('navigation advances gradually rather than teleporting', () => {
  const result = navigationStep(20, 100, 2)

  assert.equal(result.angle, 22)
  assert.equal(result.direction, 1)
  assert.equal(result.arrived, false)
})

test('navigation never overshoots the destination', () => {
  const result = navigationStep(98, 100, 5)

  assert.equal(result.angle, 100)
  assert.equal(result.arrived, true)
})

test('navigation crosses the world boundary continuously', () => {
  const result = navigationStep(359, 10, 2)

  assert.equal(result.angle, 1)
  assert.equal(result.direction, 1)
})

test('navigation stops when already at the destination', () => {
  const result = navigationStep(24, 24, 2)

  assert.equal(result.angle, 24)
  assert.equal(result.direction, 0)
  assert.equal(result.arrived, true)
})

test('navigation reaches destinations across the planet', () => {
  for (const start of [24, 128, 226, 332]) {
    for (const target of [24, 128, 226, 332]) {
      let current = start
      let arrived = false

      for (let i = 0; i < 400; i++) {
        const result = navigationStep(
          current, target, 1
        )

        current = result.angle

        if (result.arrived) {
          arrived = true
          break
        }
      }

      assert.equal(arrived, true)
      assert.ok(
        Math.abs(shortestDelta(current, target)) < 0.00001
      )
    }
  }
})
