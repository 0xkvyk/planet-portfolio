import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  Buf,
  PAL,
  T
} from '../src/planet-art/engine.js'

import {
  paintCannonballSplash,
  paintCannonballBubbles,
  SPLASH_DURATION
} from '../src/planet-art/cannonball-water.js'

function renderSplash(
  elapsed,
  rotation = 0,
  reduced = false,
  strength = 1
) {
  const buffer = new Buf(200, 200)

  paintCannonballSplash(
    buffer,
    100,
    100,
    elapsed,
    rotation,
    reduced,
    strength
  )

  return buffer
}

function visiblePixels(buffer) {
  return buffer.d.filter(pixel => pixel !== T).length
}

test('cannonball impact produces visible water effects', () => {
  assert.ok(visiblePixels(renderSplash(200)) > 0)
})

test('splash changes progressively between frames', () => {
  assert.notDeepEqual(
    renderSplash(100).d,
    renderSplash(250).d
  )
})

test('water particles rise above the impact surface', () => {
  const buffer = renderSplash(350)

  assert.ok(
    buffer.d.slice(0, 80 * 200)
      .some(pixel => pixel !== T)
  )
})

test('splash is deterministic at the same timestamp', () => {
  assert.deepEqual(
    renderSplash(300).d,
    renderSplash(300).d
  )
})

test('splash expires completely', () => {
  assert.equal(
    visiblePixels(renderSplash(SPLASH_DURATION)),
    0
  )
})

test('splash does not appear before impact', () => {
  assert.equal(
    visiblePixels(renderSplash(-100)),
    0
  )
})

test('water effects use valid palette colours', () => {
  for (let t = 0; t < SPLASH_DURATION; t += 50) {
    const buffer = renderSplash(t)

    assert.ok(buffer.d.every(
      pixel => pixel === T || pixel < PAL.length
    ))
  }
})

test('splash rotates with the planetary surface', () => {
  assert.notDeepEqual(
    renderSplash(280, 0).d,
    renderSplash(280, Math.PI / 4).d
  )
})

test('reduced motion retains a smaller water effect', () => {
  const normal = renderSplash(300)
  const reduced = renderSplash(300, 0, true)

  assert.ok(visiblePixels(reduced) > 0)

  assert.ok(
    visiblePixels(normal) >
    visiblePixels(reduced)
  )
})

test('shallow water supports a smaller splash', () => {
  assert.notDeepEqual(
    renderSplash(300, 0, false, 1).d,
    renderSplash(300, 0, false, 0.3).d
  )
})

test('zero impact strength produces no splash', () => {
  assert.equal(
    visiblePixels(renderSplash(300, 0, false, 0)),
    0
  )
})

test('submerged characters produce visible bubbles', () => {
  const buffer = new Buf(200, 200)

  paintCannonballBubbles(
    buffer, 100, 140, 500, 42
  )

  assert.ok(visiblePixels(buffer) > 0)
})

test('bubbles disappear when the character resurfaces', () => {
  const buffer = new Buf(200, 200)

  paintCannonballBubbles(
    buffer, 100, 100, 500, 0
  )

  assert.equal(visiblePixels(buffer), 0)
})

test('reduced motion suppresses underwater bubbles', () => {
  const buffer = new Buf(200, 200)

  paintCannonballBubbles(
    buffer, 100, 140, 500, 42, 0, true
  )

  assert.equal(visiblePixels(buffer), 0)
})
