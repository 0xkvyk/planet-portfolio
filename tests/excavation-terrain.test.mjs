import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  excavationDepth,
  radialSurface,
  EXCAVATION_GEOMETRY
} from '../src/planet-art/excavation-terrain.js'

test('undisturbed terrain has no excavation', () => {
  for (let x = -20; x <= 20; x++) {
    assert.equal(excavationDepth(0, x), 0)
  }
})

test('the excavation deepens progressively', () => {
  let previous = 0

  for (let i = 0; i <= 100; i++) {
    const depth = excavationDepth(i / 100, 0)

    assert.ok(depth >= previous)

    previous = depth
  }
})

test('the excavation remains within its boundaries', () => {
  for (const x of [-30, -20, 20, 30]) {
    assert.equal(excavationDepth(1, x), 0)
  }
})

test('the pit has a curved profile', () => {
  assert.ok(
    excavationDepth(1, 0) >
    excavationDepth(1, 14)
  )
})

test('the ground surface follows the planet curvature', () => {
  const centre = radialSurface(
    240, 240, 400, 262
  )

  const edge = radialSurface(
    270, 240, 400, 262
  )

  assert.equal(centre, 138)
  assert.ok(edge > centre)
})

test('excavation depth stays within the intended range', () => {
  assert.ok(
    excavationDepth(1, 0) <=
    EXCAVATION_GEOMETRY.depth + 2
  )
})
