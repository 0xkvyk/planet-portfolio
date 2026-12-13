import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  catStretchClock
} from '../src/planet-art/animal-animations/city/cat-stretch-clock.js'

test('newly arrived cats do not immediately stretch', () => {
  assert.equal(
    catStretchClock(0, 1).active,
    false
  )
})

test('cat begins stretching at its scheduled time', () => {
  assert.equal(
    catStretchClock(0, 25).active,
    true
  )
})

test('cat remains stationary during its stretch', () => {
  const start = catStretchClock(0, 25)
  const middle = catStretchClock(0, 26)
  const end = catStretchClock(0, 27)

  assert.equal(start.travelTime, middle.travelTime)
  assert.equal(middle.travelTime, end.travelTime)
})

test('cat resumes movement after stretching', () => {
  const first = catStretchClock(0, 28)
  const second = catStretchClock(0, 29)

  assert.equal(first.active, false)

  assert.ok(
    second.travelTime > first.travelTime
  )
})

test('movement does not jump when stretching finishes', () => {
  const before = catStretchClock(0, 27.799)
  const after = catStretchClock(0, 27.801)

  assert.ok(
    Math.abs(
      after.travelTime - before.travelTime
    ) < 0.003
  )
})

test('movement remains continuous across repeated actions', () => {
  let previous = catStretchClock(0, 0)

  for (let i = 1; i <= 12000; i++) {
    const current = catStretchClock(0, i / 100)

    const movement =
      current.travelTime - previous.travelTime

    assert.ok(movement >= -0.000001)
    assert.ok(movement <= 0.010001)

    previous = current
  }
})

test('different residents have independent schedules', () => {
  assert.notEqual(
    catStretchClock(0, 25).active,
    catStretchClock(10, 25).active
  )
})

test('reduced motion suppresses stretching', () => {
  const state = catStretchClock(0, 26, true)

  assert.equal(state.active, false)
  assert.equal(state.travelTime, 26)
})

test('invalid animation times are handled safely', () => {
  assert.equal(
    catStretchClock(0, NaN).travelTime,
    0
  )

  assert.equal(
    catStretchClock(0, -10).travelTime,
    0
  )
})

test('action scheduling is deterministic', () => {
  assert.deepEqual(
    catStretchClock(17, 120),
    catStretchClock(17, 120)
  )
})
