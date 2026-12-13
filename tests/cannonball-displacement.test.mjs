import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  Buf,
  PAL,
  T
} from '../src/planet-art/engine.js'

import {
  waterDisplacement,
  paintWaterDisplacement,
  WATER_DISTURBANCE_DURATION
} from '../src/planet-art/cannonball-displacement.js'

function render(elapsed, options = {}) {
  const buffer = new Buf(260, 220)

  paintWaterDisplacement(
    buffer,
    130,
    100,
    elapsed,
    options
  )

  return buffer
}

function visible(buffer) {
  return buffer.d.filter(pixel => pixel !== T).length
}

test('water remains undisturbed before impact', () => {
  assert.equal(waterDisplacement(0, -100), 0)
  assert.equal(visible(render(-100)), 0)
})

test('impact creates a surface cavity', () => {
  assert.ok(waterDisplacement(0, 180) > 0)
})

test('impact cavity is concentrated near its origin', () => {
  assert.ok(
    waterDisplacement(0, 180) >
    waterDisplacement(100, 180)
  )
})

test('water disturbance dissipates completely', () => {
  assert.equal(
    waterDisplacement(0, WATER_DISTURBANCE_DURATION),
    0
  )

  assert.equal(
    visible(render(WATER_DISTURBANCE_DURATION)),
    0
  )
})

test('crown splash produces visible water artwork', () => {
  assert.ok(visible(render(250)) > 0)
})

test('water sheets rise visibly above the surface', () => {
  const buffer = render(350)

  assert.ok(
    buffer.d.slice(0, 85 * buffer.w)
      .some(pixel => pixel !== T)
  )
})

test('water effects evolve between frames', () => {
  assert.notDeepEqual(
    render(150).d,
    render(450).d
  )
})

test('identical impact conditions produce deterministic artwork', () => {
  assert.deepEqual(
    render(300).d,
    render(300).d
  )
})

test('lower impact strength reduces displacement', () => {
  assert.ok(
    waterDisplacement(0, 180, 1) >
    waterDisplacement(0, 180, 0.3)
  )
})

test('zero strength produces no splash', () => {
  assert.equal(
    visible(render(300, { strength: 0 })),
    0
  )
})

test('reduced motion suppresses elaborate water effects', () => {
  assert.ok(
    visible(render(300)) >
    visible(render(300, { reduced: true }))
  )
})

test('water effects can follow planetary rotation', () => {
  assert.notDeepEqual(
    render(300).d,
    render(300, { rotation: Math.PI / 4 }).d
  )
})

test('water effects respect supplied clipping boundaries', () => {
  const buffer = render(300, {
    allowPixel: (x, y) => x >= 130
  })

  for (let y = 0; y < buffer.h; y++) {
    for (let x = 0; x < 130; x++) {
      assert.equal(buffer.get(x, y), T)
    }
  }
})

test('all water effects preserve the indexed palette', () => {
  for (let elapsed = 0; elapsed < 3000; elapsed += 50) {
    const buffer = render(elapsed)

    assert.ok(
      buffer.d.every(pixel =>
        pixel === T || pixel < PAL.length
      )
    )
  }
})
