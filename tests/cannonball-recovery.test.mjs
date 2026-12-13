import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  createDiveCamera,
  MAX_DIVE_CAMERA_OFFSET
} from '../src/planet-art/cannonball-camera.js'

import {
  surfaceRecovery,
  SURFACE_RECOVERY_DURATION
} from '../src/planet-art/cannonball-recovery.js'

test('camera begins at its original position', () => {
  const camera = createDiveCamera()

  assert.equal(camera.snapshot().offset, 0)
})

test('camera follows the underwater character gradually', () => {
  const camera = createDiveCamera()

  const first = camera.update(1 / 60, 85)
  const second = camera.update(1 / 60, 85)

  assert.ok(first > 0)
  assert.ok(first < 5)
  assert.ok(second > first)
})

test('camera never exceeds its tracking boundary', () => {
  const camera = createDiveCamera()

  for (let i = 0; i < 300; i++) {
    const offset = camera.update(1 / 60, 90)

    assert.ok(offset >= 0)
    assert.ok(offset <= MAX_DIVE_CAMERA_OFFSET)
  }
})

test('camera returns gradually towards the surface', () => {
  const camera = createDiveCamera()

  for (let i = 0; i < 180; i++) {
    camera.update(1 / 60, 85)
  }

  const before = camera.snapshot().offset
  const after = camera.update(1 / 60, 0)

  assert.ok(after < before)
  assert.ok(after > 0)
})

test('camera eventually returns to its exact original position', () => {
  const camera = createDiveCamera()

  for (let i = 0; i < 180; i++) {
    camera.update(1 / 60, 85)
  }

  for (let i = 0; i < 600; i++) {
    camera.update(1 / 60, 0)
  }

  assert.equal(camera.snapshot().offset, 0)
})

test('reduced motion suppresses underwater camera tracking', () => {
  const camera = createDiveCamera()

  for (let i = 0; i < 120; i++) {
    camera.update(1 / 60, 85, true)
  }

  assert.equal(camera.snapshot().offset, 0)
})

test('surface recovery begins without a rotation jump', () => {
  const state = surfaceRecovery(0)

  assert.equal(state.rotation, 0.47)
  assert.equal(state.swimmingBlend, 0)
})

test('character remains upright during initial breakthrough', () => {
  const state = surfaceRecovery(0.2)

  assert.equal(state.horizontal, 0)
  assert.equal(state.swimmingBlend, 0)
})

test('character gradually adopts a horizontal posture', () => {
  assert.ok(
    surfaceRecovery(0.8).rotation >
    surfaceRecovery(0.4).rotation
  )
})

test('normal swimming artwork is introduced near completion', () => {
  assert.equal(
    surfaceRecovery(0.5).swimmingBlend,
    0
  )

  assert.ok(
    surfaceRecovery(0.95).swimmingBlend > 0
  )
})

test('surface recovery ends in the normal swimming orientation', () => {
  const state = surfaceRecovery(
    SURFACE_RECOVERY_DURATION
  )

  assert.equal(state.rotation, Math.PI / 2)
  assert.equal(state.swimmingBlend, 1)
  assert.equal(state.phase, 'swimming')
  assert.equal(state.finished, true)
})

test('recovery posture remains continuous', () => {
  let previous = surfaceRecovery(0)

  for (let i = 1; i <= 1050; i++) {
    const current = surfaceRecovery(i / 1000)

    assert.ok(
      Math.abs(
        current.rotation - previous.rotation
      ) < 0.01
    )

    previous = current
  }
})
