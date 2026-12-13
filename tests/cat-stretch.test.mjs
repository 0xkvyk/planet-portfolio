import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  PAL,
  T
} from '../src/planet-art/engine.js'

import {
  animalPreviewSprite
} from '../src/planet-art/wildlife.js'

import {
  catStretchSprite,
  catStretchState,
  CAT_STRETCH_DURATION
} from '../src/planet-art/animal-animations/city/cat-stretch.js'

test('cat stretching preserves original sprite dimensions', () => {
  const original = animalPreviewSprite('cat', 0)

  for (let time = 0; time <= CAT_STRETCH_DURATION; time += 20) {
    const sprite = catStretchSprite(time)

    assert.equal(sprite.w, original.w)
    assert.equal(sprite.h, original.h)
  }
})

test('cat begins with its original standing artwork', () => {
  const original = animalPreviewSprite('cat', 0)

  assert.deepEqual(
    catStretchSprite(0).d,
    original.d
  )
})

test('cat returns to its original artwork', () => {
  const original = animalPreviewSprite('cat', 0)

  assert.deepEqual(
    catStretchSprite(CAT_STRETCH_DURATION).d,
    original.d
  )
})

test('stretching changes the cat pose', () => {
  assert.notDeepEqual(
    catStretchSprite(0).d,
    catStretchSprite(1000).d
  )
})

test('rear paws remain planted during stretching', () => {
  for (let time = 0; time <= CAT_STRETCH_DURATION; time += 20) {
    const sprite = catStretchSprite(time)

    assert.notEqual(sprite.get(7, 11), T)
    assert.notEqual(sprite.get(8, 11), T)
  }
})

test('all stretching frames remain visible', () => {
  for (let time = 0; time <= CAT_STRETCH_DURATION; time += 20) {
    assert.ok(
      catStretchSprite(time).d.some(pixel => pixel !== T)
    )
  }
})

test('all stretching artwork uses valid palette colours', () => {
  for (let time = 0; time <= CAT_STRETCH_DURATION; time += 20) {
    assert.ok(
      catStretchSprite(time).d.every(
        pixel => pixel === T || pixel < PAL.length
      )
    )
  }
})

test('stretching frames are cached and reused', () => {
  assert.equal(
    catStretchSprite(1000),
    catStretchSprite(1000)
  )
})

test('stretching handles invalid animation times', () => {
  assert.equal(
    catStretchSprite(NaN),
    catStretchSprite(0)
  )

  assert.equal(
    catStretchSprite(-100),
    catStretchSprite(0)
  )
})

test('stretching completes after the intended duration', () => {
  assert.equal(
    catStretchState(1000).finished,
    false
  )

  assert.equal(
    catStretchState(CAT_STRETCH_DURATION).finished,
    true
  )
})
