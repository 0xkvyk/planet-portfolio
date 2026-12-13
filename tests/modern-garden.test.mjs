import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'
import { gardenObject } from '../src/planet-art/modern-garden.js'

for (const name of [
  'tree',
  'bench',
  'fountain',
  'planter',
  'light'
]) {
  test(`${name} uses valid miniature pixel artwork`, () => {
    const sprite = gardenObject(name, 0)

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
  })
}

test('the garden fountain has animated water', () => {
  assert.notDeepEqual(
    gardenObject('fountain', 0).d,
    gardenObject('fountain', 3).d
  )
})

test('the ornamental tree has subtle foliage movement', () => {
  assert.notDeepEqual(
    gardenObject('tree', 0).d,
    gardenObject('tree', 2).d
  )
})
