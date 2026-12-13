import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  catalogue
} from '../src/planet-art/wildlife.js'

import {
  PAL, T
} from '../src/planet-art/engine.js'

import {
  renderAnimalPreview,
  previewBehaviour
} from '../src/planet-art/animal-preview-scene.js'

for (const [name] of catalogue) {
  test(`${name} has visibly changing preview frames`, () => {
    const frames = new Set()

    for (let i = 0; i < 24; i++) {
      const sprite = renderAnimalPreview(
        name,
        i / 8
      )

      assert.ok(sprite)

      assert.ok(
        sprite.d.some(pixel => pixel !== T)
      )

      assert.ok(
        sprite.d.every(pixel =>
          pixel === T || pixel < PAL.length
        )
      )

      frames.add(
        Buffer.from(sprite.d).toString('base64')
      )
    }

    assert.ok(
      frames.size > 1,
      `${name} remains stationary`
    )
  })

  test(`${name} produces a distinct signature action preview`, () => {
    const frames = new Set()

    for (let i = 0; i < 20; i++) {
      const sprite = renderAnimalPreview(
        name,
        i / 5,
        false,
        true
      )

      assert.ok(sprite)

      frames.add(
        Buffer.from(sprite.d).toString('base64')
      )
    }

    assert.ok(frames.size > 1)
  })
}

test('reduced motion disables preview actions', () => {
  for (const [name] of catalogue) {
    assert.equal(
      previewBehaviour(name, 5, true).active,
      false
    )
  }
})

test('reduced motion produces consistent preview artwork', () => {
  for (const [name] of catalogue) {
    assert.deepEqual(
      renderAnimalPreview(name, 0, true).d,
      renderAnimalPreview(name, 10, true).d
    )
  }
})
