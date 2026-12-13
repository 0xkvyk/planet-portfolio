import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  swimmingStroke
} from '../src/planet-art/swimming-stroke.js'

import {
  swimmingThrust
} from '../src/planet-art/cannonball-motion.js'

import {
  swimmingJointPose
} from '../src/planet-art/cannonball-pose.js'

test('swimming begins with extended limbs', () => {
  const stroke = swimmingStroke(0)

  assert.equal(stroke.armPull, 0)
  assert.equal(stroke.legBend, 0)
  assert.equal(stroke.propulsion, 0)
})

test('arm pull generates propulsion', () => {
  assert.ok(swimmingStroke(0.36).propulsion > 0)
})

test('knees bend before the power kick', () => {
  assert.ok(
    swimmingStroke(0.32).legBend >
    swimmingStroke(0.48).legBend
  )
})

test('kick contributes additional propulsion', () => {
  assert.ok(swimmingStroke(0.48).legKick > 0)
})

test('gliding does not generate artificial thrust', () => {
  assert.equal(swimmingStroke(0.9).propulsion, 0)
})

test('swimming cycles repeat without discontinuity', () => {
  assert.deepEqual(
    swimmingStroke(0),
    swimmingStroke(1)
  )
})

test('physics uses the same propulsion as the swimming pose', () => {
  for (let i = 0; i <= 100; i++) {
    const phase = i / 100

    assert.equal(
      swimmingThrust(phase),
      swimmingStroke(phase).propulsion
    )
  }
})

test('swimming joints remain continuous throughout the cycle', () => {
  let previous = swimmingJointPose(0)

  for (let i = 1; i <= 1000; i++) {
    const current = swimmingJointPose(i / 1000)

    for (const joint of Object.keys(current)) {
      const distance = Math.hypot(
        current[joint][0] - previous[joint][0],
        current[joint][1] - previous[joint][1]
      )

      assert.ok(distance < 0.2)
    }

    previous = current
  }
})
