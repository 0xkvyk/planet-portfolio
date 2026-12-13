import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'

import {
  depthBuilding,
  distantSkyline,
  middleSkyline
} from '../src/planet-art/new-york-depth.js'

test('New York has 28 additional background buildings', () => {
  assert.equal(distantSkyline.length, 16)
  assert.equal(middleSkyline.length, 12)
})

for (const [layer, buildings] of [
  ['distant', distantSkyline],
  ['middle', middleSkyline]
]) {
  test(`${layer} skyline uses valid pixel artwork`, () => {
    for (const building of buildings) {
      const sprite = depthBuilding(building, layer)

      assert.equal(sprite.w, building.width)
      assert.equal(sprite.h, building.height)

      assert.equal(
        sprite.d.length,
        sprite.w * sprite.h
      )

      assert.ok(
        sprite.d.every(pixel =>
          pixel === T || pixel < PAL.length
        )
      )

      assert.ok(sprite.d.some(pixel => pixel !== T))
    }
  })

  test(`${layer} skyline stays within city boundaries`, () => {
    for (const building of buildings) {
      assert.ok(building.angle >= 0)
      assert.ok(building.angle <= 90)
    }
  })
}

test('skyline building designs are distinct', () => {
  const designs = distantSkyline.map(building =>
    Buffer.from(
      depthBuilding(building, 'distant').d
    ).toString('base64')
  )

  assert.equal(new Set(designs).size, 16)
})
