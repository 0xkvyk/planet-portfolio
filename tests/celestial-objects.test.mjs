import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Buf, PAL, T } from '../src/planet-art/engine.js'

import {
  celestialObjectPosition,
  paintCelestialObjects,
  paintCrescentMoon,
  paintRingedPlanet
} from '../src/planet-art/celestial-objects.js'

function render(angle) {
  const buffer = new Buf(640, 360)
  paintCelestialObjects(buffer, angle)
  return buffer
}

test('moon produces visible pixel artwork', () => {
  const buffer = new Buf(100, 100)

  paintCrescentMoon(buffer, 50, 50)

  assert.ok(buffer.d.some(pixel => pixel !== T))
})

test('ringed planet produces visible pixel artwork', () => {
  const buffer = new Buf(100, 100)

  paintRingedPlanet(buffer, 50, 50)

  assert.ok(buffer.d.some(pixel => pixel !== T))
})

test('celestial objects wrap seamlessly', () => {
  assert.deepEqual(render(0).d, render(360).d)
})

test('celestial artwork remains deterministic', () => {
  assert.deepEqual(render(310).d, render(310).d)
})

test('celestial positions change gradually', () => {
  for (let angle = 0; angle < 360; angle += 0.1) {
    const a = celestialObjectPosition(15, angle, 640)
    const b = celestialObjectPosition(15, angle + 0.1, 640)

    assert.ok(Math.abs(a.x - b.x) < 1)
    assert.ok(
      Math.abs(a.visibility - b.visibility) < 0.01
    )
  }
})

test('objects behind the observer become invisible', () => {
  const position = celestialObjectPosition(15, 195, 640)

  assert.equal(position.visibility, 0)
})

test('celestial objects use valid palette colours', () => {
  for (const angle of [15, 45, 135, 225, 310]) {
    assert.ok(render(angle).d.every(
      pixel => pixel === T || pixel < PAL.length
    ))
  }
})

test('fully invisible objects produce no artwork', () => {
  const buffer = new Buf(100, 100)

  paintCrescentMoon(buffer, 50, 50, 13, 0)
  paintRingedPlanet(buffer, 50, 50, 9, 0)

  assert.ok(buffer.d.every(pixel => pixel === T))
})
