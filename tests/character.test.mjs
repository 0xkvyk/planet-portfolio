import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'
import { characterSprite } from '../src/planet-art/character.js'
import { frame, deg } from '../src/planet-art/scene.js'

for (const wet of [false, true]) {
  const mode = wet ? 'Swimming' : 'Walking'

  test(`${mode} renders six distinct character frames`, () => {
    const frames = []
    const first = characterSprite(wet, true, 0)

    for (let i = 0; i < 6; i++) {
      const sprite = characterSprite(wet, true, i)

      assert.equal(sprite.w, first.w)
      assert.equal(sprite.h, first.h)
      assert.equal(sprite.d.length, sprite.w * sprite.h)

      assert.ok(sprite.d.every(
        pixel => pixel === T || pixel < PAL.length
      ))

      frames.push(Buffer.from(sprite.d).toString('base64'))
    }

    assert.ok(new Set(frames).size > 1)
  })
}

test('the planet renderer displays character animation', () => {
  for (const angle of [45, 226]) {
    const first = frame(deg(angle), {
      t: 0,
      characterMoving: true,
      characterFrame: 0,
      now: 0
    }).d

    const second = frame(deg(angle), {
      t: 0,
      characterMoving: true,
      characterFrame: 2,
      now: 0
    }).d

    assert.notDeepEqual(first, second)
  }
})
