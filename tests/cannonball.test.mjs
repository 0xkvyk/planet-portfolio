import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  cannonballState,
  hasWaterContact,
  CANNONBALL_DURATION,
  CANNONBALL_MAX_DEPTH
} from '../src/planet-art/cannonball.js'

test('crossing the coastline while ascending does not trigger impact', () => {
  assert.equal(
    hasWaterContact(20, 25, 7, false),
    false
  )
})

test('airborne character remains above the water before contact', () => {
  assert.equal(
    hasWaterContact(12, 5, 7, true),
    false
  )
})

test('descending character triggers impact at the water surface', () => {
  assert.equal(
    hasWaterContact(-5, -8, 7, true),
    true
  )
})

test('cannonball begins at the water surface', () => {
  assert.equal(cannonballState(0).depth, 0)
})

test('cannonball begins in a fully tucked posture', () => {
  assert.equal(cannonballState(0).tuck, 1)
})

test('underwater descent increases progressively', () => {
  assert.ok(
    cannonballState(300).depth >
    cannonballState(150).depth
  )
})

test('water resistance reduces momentum during descent', () => {
  assert.ok(
    cannonballState(400).resistance <
    cannonballState(150).resistance
  )
})

test('cannonball reaches the intended maximum depth', () => {
  assert.equal(
    cannonballState(520).depth,
    CANNONBALL_MAX_DEPTH
  )
})

test('shallow water limits the diving depth', () => {
  assert.equal(
    cannonballState(520, 12).depth,
    12
  )
})

test('underwater depth remains continuous after impact', () => {
  const before = cannonballState(119.999).depth
  const after = cannonballState(120).depth

  assert.ok(Math.abs(after - before) < 0.01)
})

test('underwater depth remains continuous at maximum depth', () => {
  const before = cannonballState(519.999).depth
  const after = cannonballState(520).depth

  assert.ok(Math.abs(after - before) < 0.01)
})

test('buoyancy progressively brings the character upwards', () => {
  assert.ok(
    cannonballState(900).depth <
    cannonballState(650).depth
  )
})

test('character gradually releases cannonball posture', () => {
  assert.ok(
    cannonballState(900).tuck <
    cannonballState(400).tuck
  )
})

test('character returns to the surface after resurfacing', () => {
  assert.equal(
    cannonballState(CANNONBALL_DURATION).depth,
    0
  )
})

test('completed cannonball returns to swimming', () => {
  const state = cannonballState(CANNONBALL_DURATION)

  assert.equal(state.phase, 'swimming')
  assert.equal(state.finished, true)
  assert.equal(state.tuck, 0)
  assert.equal(state.rotation, Math.PI / 2)
})

test('cannonball never exceeds available water depth', () => {
  for (let time = 0; time <= 1500; time += 5) {
    const state = cannonballState(time, 25)

    assert.ok(state.depth >= 0)
    assert.ok(state.depth <= 25)
  }
})
