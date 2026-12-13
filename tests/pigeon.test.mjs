import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'
import { catalogue } from '../src/planet-art/wildlife.js'
import { pigeonSprite } from '../src/planet-art/pigeon.js'

test('pigeon replaces the scarlet macaw', () => {
  assert.ok(catalogue.some(a => a[0] === 'pigeon'))
  assert.ok(!catalogue.some(a => a[0] === 'scarlet macaw'))
  assert.equal(catalogue.length, 27)
})

for (const flying of [true, false]) {
  test(`pigeon has animated ${flying ? 'flight' : 'walking'} poses`, () => {
    const frames = new Set()

    for (let i = 0; i < 6; i++) {
      const sprite = pigeonSprite(i, flying)

      assert.equal(sprite.w, 23)
      assert.equal(sprite.h, 19)

      assert.ok(
        sprite.d.every(pixel =>
          pixel === T || pixel < PAL.length
        )
      )

      frames.add(Buffer.from(sprite.d).toString('base64'))
    }

    assert.ok(frames.size > 1)
  })
}
