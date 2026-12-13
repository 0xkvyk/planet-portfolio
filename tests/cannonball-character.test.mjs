import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  Buf,
  PAL,
  T
} from '../src/planet-art/engine.js'

import {
  paintCannonballCharacter,
  cannonballPose
} from '../src/planet-art/cannonball-character.js'

import {
  cannonballState,
  CANNONBALL_DURATION
} from '../src/planet-art/cannonball.js'

function render(elapsed, depth = 42, reduced = false) {
  const buffer = new Buf(200, 200)

  const state = paintCannonballCharacter(
    buffer,
    100,
    80,
    elapsed,
    depth,
    false,
    reduced
  )

  return { buffer, state }
}

function visiblePixels(buffer) {
  return buffer.d.filter(pixel => pixel !== T).length
}

test('character remains visible during water impact', () => {
  assert.ok(
    visiblePixels(render(80).buffer) > 0
  )
})

test('character remains visible during deep submersion', () => {
  assert.ok(
    visiblePixels(render(520).buffer) > 0
  )
})

test('character remains visible while resurfacing', () => {
  assert.ok(
    visiblePixels(render(900).buffer) > 0
  )
})

test('character reaches the configured diving depth', () => {
  assert.equal(
    render(520).state.depth,
    42
  )
})

test('shallow water restricts character depth', () => {
  assert.equal(
    render(520, 12).state.depth,
    12
  )
})

test('cannonball starts with tucked character artwork', () => {
  assert.equal(
    cannonballPose(cannonballState(0)),
    'cannonball'
  )
})

test('character untucks during resurfacing', () => {
  assert.equal(
    cannonballPose(cannonballState(1000)),
    'resurfacing'
  )
})

test('underwater animation produces distinct frames', () => {
  assert.notDeepEqual(
    render(200).buffer.d,
    render(520).buffer.d
  )
})

test('underwater artwork uses valid palette colours', () => {
  for (let time = 0; time < CANNONBALL_DURATION; time += 25) {
    const { buffer } = render(time)

    assert.ok(
      buffer.d.every(
        colour => colour === T || colour < PAL.length
      )
    )
  }
})

test('underwater rendering is deterministic', () => {
  assert.deepEqual(
    render(450).buffer.d,
    render(450).buffer.d
  )
})

test('reduced motion preserves character visibility', () => {
  assert.ok(
    visiblePixels(render(500, 42, true).buffer) > 0
  )
})

test('completed cannonball releases the character to swimming', () => {
  const { buffer, state } = render(CANNONBALL_DURATION)

  assert.equal(state.finished, true)
  assert.equal(state.depth, 0)
  assert.equal(visiblePixels(buffer), 0)
})
