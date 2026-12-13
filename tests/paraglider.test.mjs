import assert from 'node:assert/strict'
import { test } from 'node:test'

import { PAL, T } from '../src/planet-art/engine.js'

import {
  paragliderPosition,
  paragliderSprite
} from '../src/planet-art/paraglider.js'

import {
  CANOPY_LIFETIME,
  landedCanopySprite
} from '../src/planet-art/landed-canopy.js'

function checkSprite(sprite) {
  assert.equal(sprite.d.length, sprite.w * sprite.h)

  assert.ok(
    sprite.d.every(pixel => pixel === T || pixel < PAL.length)
  )

  assert.ok(sprite.d.some(pixel => pixel !== T))
}

test('paraglider starts at the summit and lands at the mountain base', () => {
  const start = paragliderPosition(0)
  const middle = paragliderPosition(0.5)
  const landing = paragliderPosition(1)

  assert.equal(start.y, 29)
  assert.equal(landing.y, 107)
  assert.ok(middle.x > start.x + 20)
})

test('the canopy deploys and remains open until landing', () => {
  assert.equal(paragliderPosition(0).canopy, 0)
  assert.equal(paragliderPosition(0.5).canopy, 1)
  assert.equal(paragliderPosition(1).canopy, 1)
})

test('paragliding renders valid and distinct animation frames', () => {
  const frames = []

  for (const progress of [0, 0.1, 0.3, 0.5, 0.7, 1]) {
    const sprite = paragliderSprite(progress)

    checkSprite(sprite)

    frames.push(Buffer.from(sprite.d).toString('base64'))
  }

  assert.ok(new Set(frames).size > 1)
})

test('detached canopy settles into folded fabric', () => {
  const falling = landedCanopySprite(0)
  const settled = landedCanopySprite(450)

  checkSprite(falling)
  checkSprite(settled)

  assert.equal(falling.w, settled.w)
  assert.equal(falling.h, settled.h)

  assert.notDeepEqual(falling.d, settled.d)
})

test('detached canopy has a three-second lifetime', () => {
  assert.equal(CANOPY_LIFETIME, 3000)
})
