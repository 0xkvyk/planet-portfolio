import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Buf, N, PAL, T } from '../src/planet-art/engine.js'

import {
  paintSummitSnow,
  paintAlpineClouds,
  shootingStarPosition
} from '../src/planet-art/alpine-atmosphere.js'

test('summit snow produces visible particles', () => {
  const b = new Buf(120, 120)

  paintSummitSnow(b, 40, 20, 1000)

  assert.ok(b.d.some(pixel => pixel !== T))
})

test('summit snow changes between frames', () => {
  const a = new Buf(120, 120)
  const b = new Buf(120, 120)

  paintSummitSnow(a, 40, 20, 1000)
  paintSummitSnow(b, 40, 20, 1800)

  assert.notDeepEqual(a.d, b.d)
})

test('atmospheric effects use valid palette colours', () => {
  const b = new Buf(120, 120)

  paintSummitSnow(b, 40, 20, 1000)
  paintAlpineClouds(b, 60, 100, 1000)

  assert.ok(
    b.d.every(pixel => pixel === T || pixel < PAL.length)
  )
})

test('clouds do not overwrite solid rock', () => {
  const b = new Buf(200, 200)

  b.d.fill(N.rock)

  const original = b.d.slice()

  paintAlpineClouds(b, 100, 150, 1000)

  assert.deepEqual(b.d, original)
})

test('shooting stars appear only briefly', () => {
  assert.ok(shootingStarPosition(500))
  assert.equal(shootingStarPosition(5000), null)
})

test('shooting star positions remain deterministic', () => {
  assert.deepEqual(
    shootingStarPosition(500),
    shootingStarPosition(500)
  )
})
