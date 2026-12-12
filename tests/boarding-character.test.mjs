import assert from 'node:assert/strict'
import { test } from 'node:test'

import { PAL, T } from '../src/planet-art/engine.js'

import {
  boardingCharacter,
  boardingPosition,
  paintBoardingCharacter
} from '../src/planet-art/boarding-character.js'

import {
  expeditionBoat
} from '../src/planet-art/expedition-boat.js'

test('boarding character has valid animated climbing poses', () => {
  const frames = new Set()

  for (let phase = 0; phase < 8; phase++) {
    const sprite = boardingCharacter(phase)

    assert.equal(sprite.w, 14)
    assert.equal(sprite.h, 20)

    assert.equal(
      sprite.d.length,
      sprite.w * sprite.h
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

  assert.ok(frames.size > 1)
})

test('boarding route climbs without overshooting the deck', () => {
  let previous = boardingPosition(0).y

  assert.equal(previous, 96)

  for (let i = 1; i <= 1000; i++) {
    const position = boardingPosition(i / 1000)

    assert.equal(position.x, 76)
    assert.ok(position.y <= previous + 0.00001)
    assert.ok(position.y >= 53)

    previous = position.y
  }

  assert.equal(boardingPosition(1).y, 53)
})

test('boarding character fits inside the extended boat buffer', () => {
  const boat = expeditionBoat(0, 1)

  for (let i = 0; i <= 100; i++) {
    const p = i / 100
    const position = boardingPosition(p)

    assert.ok(position.y < boat.h)
    assert.ok(position.x >= 7)
    assert.ok(position.x + 7 <= boat.w)
  }
})

test('boarding adds visible character pixels to the vessel', () => {
  const boat = expeditionBoat(0, 1)
  const before = Buffer.from(boat.d)

  // Avoid modifying cached boat artwork.
  const copy = Object.create(Object.getPrototypeOf(boat))
  Object.assign(copy, boat)
  copy.d = boat.d.slice()

  paintBoardingCharacter(copy, 0.5)

  assert.notDeepEqual(
    Buffer.from(copy.d),
    before
  )

  assert.deepEqual(
    Buffer.from(boat.d),
    before
  )
})
