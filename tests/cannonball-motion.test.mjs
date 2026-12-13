import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  createCannonballMotion,
  swimmingThrust
} from '../src/planet-art/cannonball-motion.js'

function simulate(options = {}, seconds = 12) {
  const motion = createCannonballMotion(options)
  const frames = []

  for (let i = 0; i < seconds * 120; i++) {
    const state = motion.update(1 / 120)

    frames.push(state)

    if (state.finished) break
  }

  return frames
}

test('cannonball carries momentum beneath the surface', () => {
  const frames = simulate()

  assert.ok(frames[20].depth > frames[5].depth)
})

test('water resistance reduces downward velocity', () => {
  const frames = simulate()

  assert.ok(frames[20].velocity < frames[5].velocity)
})

test('full cannonball achieves substantial diving depth', () => {
  const frames = simulate()

  const deepest = Math.max(
    ...frames.map(frame => frame.depth)
  )

  assert.ok(deepest >= 35)
  assert.ok(deepest <= 45)
})

test('shallow water limits penetration', () => {
  const frames = simulate({
    availableDepth: 20
  })

  assert.ok(
    frames.every(frame => frame.depth <= 20)
  )
})

test('character untucks during underwater recovery', () => {
  const frames = simulate()

  assert.ok(
    frames.some(frame =>
      frame.phase === 'recovery' &&
      frame.tuck < 1
    )
  )
})

test('swimming strokes generate active propulsion', () => {
  assert.ok(
    swimmingThrust(0.4) >
    swimmingThrust(0.85)
  )
})

test('swimming thrust repeats continuously', () => {
  assert.equal(
    swimmingThrust(0),
    swimmingThrust(1)
  )
})

test('active swimming produces upward movement', () => {
  const frames = simulate()

  assert.ok(
    frames.some(frame =>
      frame.phase === 'ascending' &&
      frame.velocity < 0
    )
  )
})

test('surface recovery reaches ordinary swimming', () => {
  const frames = simulate()
  const final = frames.at(-1)

  assert.equal(final.finished, true)
  assert.equal(final.phase, 'swimming')
  assert.equal(final.depth, 0)
})

test('all movement values remain finite', () => {
  const frames = simulate()

  for (const frame of frames) {
    for (const key of [
      'depth',
      'velocity',
      'horizontal',
      'horizontalVelocity',
      'rotation',
      'stroke'
    ]) {
      assert.ok(Number.isFinite(frame[key]))
    }
  }
})

test('movement does not continue after completion', () => {
  const motion = createCannonballMotion()

  for (let i = 0; i < 1440; i++) {
    motion.update(1 / 120)
  }

  const before = motion.snapshot()
  const after = motion.update(0.1)

  assert.equal(before.finished, true)
  assert.deepEqual(before, after)
})
