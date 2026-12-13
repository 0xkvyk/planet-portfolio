import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Buf, PAL, T } from '../src/planet-art/engine.js'

import {
  celestialEventState,
  paintCelestialEvents
} from '../src/planet-art/celestial-events.js'

function render(angle, now, reduced = false) {
  const buffer = new Buf(640, 360)

  paintCelestialEvents(buffer, angle, now, {
    reduced
  })

  return buffer
}

test('celestial events are deterministic', () => {
  assert.deepEqual(
    celestialEventState(210500),
    celestialEventState(210500)
  )
})

test('sky remains peaceful between scheduled events', () => {
  assert.equal(celestialEventState(0).length, 0)
})

test('meteor showers contain coordinated events', () => {
  const states = celestialEventState(211000)

  assert.ok(
    states.filter(event =>
      event.type === 'meteor'
    ).length >= 2
  )
})

test('rare comet appears during its scheduled window', () => {
  assert.ok(
    celestialEventState(370000)
      .some(event => event.type === 'comet')
  )
})

test('completed comet disappears', () => {
  assert.equal(
    celestialEventState(400000)
      .some(event => event.type === 'comet'),
    false
  )
})

test('comet produces visible artwork', () => {
  assert.ok(
    render(310, 370000).d
      .some(pixel => pixel !== T)
  )
})

test('comet movement changes between frames', () => {
  assert.notDeepEqual(
    render(310, 370000).d,
    render(310, 372000).d
  )
})

test('celestial events wrap seamlessly around the planet', () => {
  assert.deepEqual(
    render(0, 370000).d,
    render(360, 370000).d
  )
})

test('reduced motion suppresses celestial events', () => {
  assert.ok(
    render(310, 370000, true).d
      .every(pixel => pixel === T)
  )
})

test('celestial event artwork preserves the palette', () => {
  assert.ok(
    render(310, 370000).d.every(
      pixel => pixel === T || pixel < PAL.length
    )
  )
})
