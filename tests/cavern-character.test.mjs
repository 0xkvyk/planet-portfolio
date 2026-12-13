import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'

import {
  ropeCharacter,
  cavernDescentPosition
} from '../src/planet-art/cavern-character.js'

test('rope climbing preserves miniature character dimensions', () => {
  const frames = new Set()

  for (let i = 0; i < 8; i++) {
    const sprite = ropeCharacter(i)

    assert.equal(sprite.w, 14)
    assert.equal(sprite.h, 18)

    assert.equal(
      sprite.d.length,
      sprite.w * sprite.h
    )

    assert.ok(
      sprite.d.every(pixel =>
        pixel === T || pixel < PAL.length
      )
    )

    frames.add(Buffer.from(sprite.d).toString('base64'))
  }

  assert.ok(frames.size > 4)
})

test('the descent starts at the surface and ends at the floor', () => {
  assert.equal(cavernDescentPosition(0).depth, 0)
  assert.equal(cavernDescentPosition(1).depth, 90)
})

test('the rope descent never overshoots the cavern floor', () => {
  let previous = 0

  for (let i = 0; i <= 1000; i++) {
    const current =
      cavernDescentPosition(i / 1000).depth

    assert.ok(current >= previous - 0.00001)
    assert.ok(current <= 90)

    previous = current
  }
})

test('the character pauses briefly between lowering movements', () => {
  assert.equal(
    cavernDescentPosition(0.01).depth,
    cavernDescentPosition(0).depth
  )
})
