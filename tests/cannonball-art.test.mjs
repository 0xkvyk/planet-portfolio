import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  PAL,
  T
} from '../src/planet-art/engine.js'

import {
  jumpingCharacterSprite,
  characterSprite
} from '../src/planet-art/character.js'

const poses = [
  'anticipation',
  'takeoff',
  'airborne',
  'preparing',
  'cannonball',
  'recovery',
  'resurfacing'
]

for (const pose of poses) {
  test(`${pose} uses valid character artwork`, () => {
    const sprite = jumpingCharacterSprite(pose)

    assert.equal(sprite.w, 14)
    assert.equal(sprite.h, 18)
    assert.equal(sprite.d.length, 252)

    assert.ok(
      sprite.d.some(pixel => pixel !== T)
    )

    assert.ok(
      sprite.d.every(
        pixel => pixel === T || pixel < PAL.length
      )
    )
  })
}

test('all seven jumping poses are visually distinct', () => {
  const frames = poses.map(pose =>
    Buffer.from(
      jumpingCharacterSprite(pose).d
    ).toString('base64')
  )

  assert.equal(
    new Set(frames).size,
    poses.length
  )
})

test('cannonball differs from normal airborne posture', () => {
  assert.notDeepEqual(
    jumpingCharacterSprite('cannonball').d,
    jumpingCharacterSprite('airborne').d
  )
})

test('cannonball differs from ordinary standing artwork', () => {
  assert.notDeepEqual(
    jumpingCharacterSprite('cannonball').d,
    characterSprite(false, false, 0).d
  )
})

test('unknown poses fall back to airborne artwork', () => {
  assert.deepEqual(
    jumpingCharacterSprite('unknown').d,
    jumpingCharacterSprite('airborne').d
  )
})

test('jumping does not alter existing walking artwork', () => {
  const before = characterSprite(
    false, true, 1
  ).d.slice()

  for (const pose of poses) {
    jumpingCharacterSprite(pose)
  }

  assert.deepEqual(
    characterSprite(false, true, 1).d,
    before
  )
})

test('jumping does not alter existing swimming artwork', () => {
  const before = characterSprite(
    true, true, 1
  ).d.slice()

  for (const pose of poses) {
    jumpingCharacterSprite(pose)
  }

  assert.deepEqual(
    characterSprite(true, true, 1).d,
    before
  )
})
