import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'
import { newYorkBuilding } from '../src/planet-art/new-york.js'

const buildings = [
  'empire',
  'deco',
  'times',
  'flatiron',
  'glass',
  'apartment'
]

for (const name of buildings) {
  test(`${name} has valid skyline artwork`, () => {
    const first = newYorkBuilding(name, 0)

    for (let phase = 0; phase < 8; phase++) {
      const sprite = newYorkBuilding(name, phase)

      assert.equal(sprite.w, first.w)
      assert.equal(sprite.h, first.h)
      assert.equal(sprite.d.length, sprite.w * sprite.h)

      assert.ok(
        sprite.d.every(pixel =>
          pixel === T || pixel < PAL.length
        )
      )

      assert.ok(sprite.d.some(pixel => pixel !== T))
    }
  })
}

test('Times Square advertisements animate', () => {
  assert.notDeepEqual(
    newYorkBuilding('times', 0).d,
    newYorkBuilding('times', 3).d
  )
})

test('the skyline contains distinct architectural designs', () => {
  const designs = buildings.map(name =>
    Buffer.from(newYorkBuilding(name).d).toString('base64')
  )

  assert.equal(
    new Set(designs).size,
    buildings.length
  )
})
