import assert from 'node:assert/strict'
import { test } from 'node:test'

import { PAL, T } from '../src/planet-art/engine.js'
import { climbingCharacter } from '../src/planet-art/climbing-character.js'

test('ice climbing uses eight distinct pixel art poses', () => {
  const frames = []

  for (let phase = 0; phase < 8; phase++) {
    const sprite = climbingCharacter(phase, false)

    assert.equal(sprite.w, 21)
    assert.equal(sprite.h, 24)
    assert.equal(sprite.d.length, sprite.w * sprite.h)

    assert.ok(
      sprite.d.every(pixel => pixel === T || pixel < PAL.length)
    )

    assert.ok(sprite.d.some(pixel => pixel !== T))

    frames.push(Buffer.from(sprite.d).toString('base64'))
  }

  assert.equal(
    new Set(frames).size,
    8,
    'Every climbing pose must be distinct'
  )
})
