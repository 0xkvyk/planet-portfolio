import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Buf, PAL, T } from '../src/planet-art/engine.js'

import {
  streetProfile,
  paintModernStreet
} from '../src/planet-art/modern-street.js'

test('urban infrastructure remains inside the City', () => {
  for (const angle of [100, 180, 226, 300, 359]) {
    assert.equal(streetProfile(angle), null)
  }
})

test('the residence and garden remain pedestrian areas', () => {
  for (const angle of [8, 24, 35, 43]) {
    const profile = streetProfile(angle)

    assert.equal(profile.downtown, false)
    assert.equal(profile.road, 0)
  }
})

test('the roadway is restricted to downtown', () => {
  for (const angle of [51, 63, 74, 84]) {
    const profile = streetProfile(angle)

    assert.equal(profile.downtown, true)
    assert.ok(profile.road > 0)
  }
})

test('modern streets render valid palette colours', () => {
  const b = new Buf(600, 600)

  paintModernStreet(
    b,
    54 * Math.PI / 180,
    300,
    400,
    262
  )

  assert.ok(
    b.d.every(pixel =>
      pixel === T || pixel < PAL.length
    )
  )

  assert.ok(
    b.d.some(pixel => pixel !== T)
  )
})
