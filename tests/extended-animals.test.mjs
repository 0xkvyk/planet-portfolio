import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'
import { catalogue } from '../src/planet-art/wildlife.js'

import {
  extendedAnimalCatalogue,
  extendedAnimalSprite
} from '../src/planet-art/extended-animals.js'

test('the planet has 27 unique animal types', () => {
  assert.equal(catalogue.length, 27)
  assert.equal(new Set(catalogue.map(a => a[0])).size, 27)
})

test('the six new animals belong to the correct habitats', () => {
  assert.deepEqual(extendedAnimalCatalogue, [
    ['fennec fox', 'desert'],
    ['armadillo', 'desert'],
    ['alpine ibex', 'alps'],
    ['snow leopard', 'alps'],
    ['scarlet macaw', 'sky'],
    ['phoenix', 'sky'],
  ])

  for (const [name, habitat] of extendedAnimalCatalogue) {
    assert.ok(
      catalogue.some(a => a[0] === name && a[1] === habitat)
    )
  }
})

for (const [name] of extendedAnimalCatalogue) {
  test(`${name} renders valid animated pixel art`, () => {
    const frames = []
    const count = name === 'armadillo' ? 12 : 4

    for (let phase = 0; phase < count; phase++) {
      const sprite = extendedAnimalSprite(name, phase)

      assert.ok(sprite)
      assert.equal(sprite.d.length, sprite.w * sprite.h)

      assert.ok(
        sprite.d.every(pixel => pixel === T || pixel < PAL.length),
        'Every visible pixel must use the planet palette'
      )

      assert.ok(
        sprite.d.some(pixel => pixel !== T),
        'Sprite must contain visible pixels'
      )

      frames.push(Buffer.from(sprite.d).toString('base64'))
    }

    assert.ok(
      new Set(frames).size > 1,
      'Animal must have distinct animation frames'
    )
  })
}
