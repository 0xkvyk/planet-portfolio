import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  catalogue,
  animalPreviewSprite
} from '../src/planet-art/wildlife.js'

import {
  PAL,
  T
} from '../src/planet-art/engine.js'

for (const [name, habitat] of catalogue) {
  test(`${name} has valid catalogue preview artwork`, () => {
    for (let frame = 0; frame < 12; frame++) {
      const sprite = animalPreviewSprite(
        name,
        frame / 5,
        false,
        habitat === 'water' || habitat === 'shore'
      )

      assert.ok(sprite)
      assert.ok(sprite.w > 0)
      assert.ok(sprite.h > 0)

      assert.equal(
        sprite.d.length,
        sprite.w * sprite.h
      )

      assert.ok(
        sprite.d.every(pixel =>
          pixel === T || pixel < PAL.length
        )
      )

      assert.ok(
        sprite.d.some(pixel => pixel !== T)
      )
    }
  })
}

test('unknown animals return no preview artwork', () => {
  assert.equal(
    animalPreviewSprite('unknown-creature'),
    null
  )
})

test('reduced motion keeps animal previews stationary', () => {
  for (const [name] of catalogue) {
    const first = animalPreviewSprite(name, 0, true)
    const later = animalPreviewSprite(name, 10, true)

    assert.deepEqual(first.d, later.d)
  }
})

test('pigeon preview contains distinct animated frames', () => {
  const frames = new Set()

  for (let i = 0; i < 12; i++) {
    const sprite = animalPreviewSprite(
      'pigeon',
      i / 8
    )

    frames.add(
      Buffer.from(sprite.d).toString('base64')
    )
  }

  assert.ok(frames.size > 1)
})
