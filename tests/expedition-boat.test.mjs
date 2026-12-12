import assert from 'node:assert/strict'
import { test } from 'node:test'

import { PAL, T } from '../src/planet-art/engine.js'

import {
  expeditionBoat,
  BOAT_GEOMETRY
} from '../src/planet-art/expedition-boat.js'

test('expedition boat uses consistent dimensions and palette', () => {
  for (let frame = 0; frame < 8; frame++) {
    const boat = expeditionBoat(frame, 0)

    assert.equal(boat.w, BOAT_GEOMETRY.width)
    assert.equal(boat.h, BOAT_GEOMETRY.height)

    assert.equal(
      boat.d.length,
      boat.w * boat.h
    )

    assert.ok(
      boat.d.every(pixel =>
        pixel === T || pixel < PAL.length
      )
    )
  }
})

test('the boat contains distinct environmental animation frames', () => {
  const frames = new Set()

  for (let frame = 0; frame < 8; frame++) {
    const boat = expeditionBoat(frame, 0)

    frames.add(
      Buffer.from(boat.d).toString('base64')
    )
  }

  assert.ok(frames.size > 1)
})

test('the rope ladder deploys in visible stages', () => {
  const folded = expeditionBoat(0, 0)
  const partial = expeditionBoat(0, 0.5)
  const extended = expeditionBoat(0, 1)

  assert.notDeepEqual(folded.d, partial.d)
  assert.notDeepEqual(partial.d, extended.d)
})
