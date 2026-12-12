import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'

import {
  amberChamber,
  CHAMBER
} from '../src/planet-art/amber-chamber.js'

test('amber chamber uses valid pixel artwork', () => {
  const sprite = amberChamber(0, 1)

  assert.equal(sprite.w, CHAMBER.width)
  assert.equal(sprite.h, CHAMBER.height)
  assert.equal(sprite.d.length, sprite.w * sprite.h)

  assert.ok(
    sprite.d.every(pixel =>
      pixel === T || pixel < PAL.length
    )
  )
})

test('the chamber entrance opens progressively', () => {
  assert.notDeepEqual(
    amberChamber(0, 0).d,
    amberChamber(0, 1).d
  )
})

test('underground water and droplets are animated', () => {
  assert.notDeepEqual(
    amberChamber(0, 1).d,
    amberChamber(3, 1).d
  )
})

test('the cavern has a transparent irregular boundary', () => {
  const sprite = amberChamber(0, 1)

  assert.equal(sprite.get(0, 0), T)
  assert.equal(sprite.get(sprite.w - 1, 0), T)
  assert.equal(sprite.get(0, sprite.h - 1), T)
})
