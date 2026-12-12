import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'

import {
  dinosaurFossil,
  FOSSIL_GEOMETRY
} from '../src/planet-art/dinosaur-fossil.js'

test('dinosaur fossil uses consistent dimensions and colours', () => {
  for (let frame = 0; frame < 8; frame++) {
    for (const excavation of [0, 0.5, 1]) {
      const sprite = dinosaurFossil(excavation, frame)

      assert.equal(sprite.w, FOSSIL_GEOMETRY.width)
      assert.equal(sprite.h, FOSSIL_GEOMETRY.height)
      assert.equal(sprite.d.length, sprite.w * sprite.h)

      assert.ok(
        sprite.d.every(pixel =>
          pixel === T || pixel < PAL.length
        )
      )

      assert.ok(sprite.d.some(pixel => pixel !== T))
    }
  }
})

test('excavation progressively reveals buried fossil artwork', () => {
  const buried = dinosaurFossil(0, 0)
  const partial = dinosaurFossil(0.5, 0)
  const revealed = dinosaurFossil(1, 0)

  assert.notDeepEqual(buried.d, partial.d)
  assert.notDeepEqual(partial.d, revealed.d)
})

test('wind-driven sand has distinct animation frames', () => {
  const frames = new Set()

  for (let phase = 0; phase < 8; phase++) {
    const sprite = dinosaurFossil(0, phase)
    frames.add(Buffer.from(sprite.d).toString('base64'))
  }

  assert.ok(frames.size > 1)
})
