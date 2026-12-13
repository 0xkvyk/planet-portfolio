import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  JUMP_DURATION,
  JUMP_HEIGHT,
  jumpHeight,
  jumpFinished,
  isSwimmingAngle
} from '../src/planet-art/character-jump.js'

test('jump begins at ground level', () => {
  assert.equal(jumpHeight(0), 0)
})

test('jump reaches its maximum height at the midpoint', () => {
  assert.equal(
    jumpHeight(JUMP_DURATION / 2),
    JUMP_HEIGHT
  )
})

test('jump returns to ground level', () => {
  assert.equal(jumpHeight(JUMP_DURATION), 0)
})

test('jump has a symmetrical trajectory', () => {
  assert.equal(
    jumpHeight(JUMP_DURATION / 4),
    jumpHeight(JUMP_DURATION * 0.75)
  )
})

test('jump rises progressively before its peak', () => {
  assert.ok(jumpHeight(100) > jumpHeight(50))
  assert.ok(jumpHeight(200) > jumpHeight(100))
})

test('jump descends progressively after its peak', () => {
  assert.ok(jumpHeight(400) > jumpHeight(500))
  assert.ok(jumpHeight(500) > jumpHeight(600))
})

test('jump height never falls below ground level', () => {
  assert.equal(jumpHeight(-100), 0)
  assert.equal(jumpHeight(1000), 0)
})

test('jump height never exceeds its configured maximum', () => {
  for (let elapsed = 0; elapsed <= 800; elapsed++) {
    assert.ok(jumpHeight(elapsed) <= JUMP_HEIGHT)
  }
})

test('jump completes only after its configured duration', () => {
  assert.equal(jumpFinished(649), false)
  assert.equal(jumpFinished(650), true)
  assert.equal(jumpFinished(900), true)
})

test('city mountain and desert locations allow land movement', () => {
  assert.equal(isSwimmingAngle(45), false)
  assert.equal(isSwimmingAngle(138), false)
  assert.equal(isSwimmingAngle(318), false)
})

test('ocean locations are recognized as swimming terrain', () => {
  assert.equal(isSwimmingAngle(200), true)
  assert.equal(isSwimmingAngle(226), true)
  assert.equal(isSwimmingAngle(250), true)
})

test('swimming detection respects the world angle boundary', () => {
  assert.equal(
    isSwimmingAngle(226),
    isSwimmingAngle(586)
  )

  assert.equal(
    isSwimmingAngle(226),
    isSwimmingAngle(-134)
  )
})
