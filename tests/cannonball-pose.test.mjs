import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'

import {
  cannonballJointPose,
  articulatedCannonballSprite,
  swimmingJointPose
} from '../src/planet-art/cannonball-pose.js'

test('cannonball knees rise towards the chest', () => {
  const standing = cannonballJointPose()
  const tucked = cannonballJointPose({ tuck: 1 })

  assert.ok(tucked.knee[1] < standing.knee[1])
  assert.ok(tucked.foot[1] < standing.foot[1])
})

test('cannonball hands reach towards tucked legs', () => {
  const pose = cannonballJointPose({ tuck: 1 })

  const distance = Math.hypot(
    pose.hand[0] - pose.knee[0],
    pose.hand[1] - pose.knee[1]
  )

  assert.ok(distance <= 4)
})

test('tucking progresses continuously', () => {
  let previous = cannonballJointPose({ tuck: 0 })

  for (let tuck = 0.01; tuck <= 1; tuck += 0.01) {
    const current = cannonballJointPose({ tuck })

    for (const joint of Object.keys(current)) {
      const distance = Math.hypot(
        current[joint][0] - previous[joint][0],
        current[joint][1] - previous[joint][1]
      )

      assert.ok(distance < 0.3)
    }

    previous = current
  }
})

test('swimming produces distinct coordinated poses', () => {
  assert.notDeepEqual(
    swimmingJointPose(0),
    swimmingJointPose(0.5)
  )
})

test('swimming stroke repeats without a boundary jump', () => {
  assert.deepEqual(
    swimmingJointPose(0),
    swimmingJointPose(1)
  )
})

test('articulated character remains visible', () => {
  for (let tuck = 0; tuck <= 1; tuck += 0.1) {
    const sprite = articulatedCannonballSprite({ tuck })

    assert.ok(sprite.d.some(pixel => pixel !== T))
  }
})

test('articulated artwork uses the existing palette', () => {
  for (let stroke = 0; stroke <= 1; stroke += 0.05) {
    const sprite = articulatedCannonballSprite({
      swimming: 1,
      stroke
    })

    assert.ok(sprite.d.every(
      pixel => pixel === T || pixel < PAL.length
    ))
  }
})

test('cannonball artwork differs from standing', () => {
  assert.notDeepEqual(
    articulatedCannonballSprite().d,
    articulatedCannonballSprite({ tuck: 1 }).d
  )
})
