import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Buf, PAL, T } from '../src/planet-art/engine.js'

import {
  auroraIntensity,
  auroraCurtain,
  paintAurora,
  moonlightIntensity,
  moonlightReflection
} from '../src/planet-art/celestial-lighting.js'

function render(angle, now = 10000, reduced = false) {
  const buffer = new Buf(640, 360)

  paintAurora(buffer, angle, now, {
    reduced
  })

  return buffer
}

test('aurora is strongest in the mountain region', () => {
  assert.ok(
    auroraIntensity(135) >
    auroraIntensity(45)
  )

  assert.ok(
    auroraIntensity(135) >
    auroraIntensity(225)
  )
})

test('aurora intensity wraps seamlessly', () => {
  assert.equal(
    auroraIntensity(0),
    auroraIntensity(360)
  )
})

test('aurora intensity changes gradually', () => {
  for (let angle = 0; angle < 360; angle += 0.5) {
    assert.ok(
      Math.abs(
        auroraIntensity(angle + 0.5) -
        auroraIntensity(angle)
      ) < 0.02
    )
  }
})

test('aurora curtains move over time', () => {
  assert.notEqual(
    auroraCurtain(0.3, 0),
    auroraCurtain(0.3, 5)
  )
})

test('mountain aurora produces visible artwork', () => {
  assert.ok(
    render(135).d.some(pixel => pixel !== T)
  )
})

test('aurora artwork is deterministic', () => {
  assert.deepEqual(
    render(135).d,
    render(135).d
  )
})

test('aurora wraps across the world boundary', () => {
  assert.deepEqual(
    render(0).d,
    render(360).d
  )
})

test('reduced motion keeps the aurora stationary', () => {
  assert.deepEqual(
    render(135, 1000, true).d,
    render(135, 9000, true).d
  )
})

test('aurora preserves the indexed palette', () => {
  assert.ok(
    render(135).d.every(
      pixel => pixel === T || pixel < PAL.length
    )
  )
})

test('moonlight follows celestial visibility', () => {
  assert.equal(moonlightIntensity(15), 1)
  assert.equal(moonlightIntensity(195), 0)
})

test('moonlight reflections remain near the surface', () => {
  assert.equal(
    moonlightReflection(15, 0, 30, 1000),
    0
  )
})

test('reflections fluctuate naturally over time', () => {
  assert.notEqual(
    moonlightReflection(15, 0, 5, 1000),
    moonlightReflection(15, 0, 5, 5000)
  )
})

test('reduced motion suppresses reflection movement', () => {
  assert.equal(
    moonlightReflection(15, 0, 5, 1000, true),
    moonlightReflection(15, 0, 5, 5000, true)
  )
})
