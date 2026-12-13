import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Buf, PAL, T } from '../src/planet-art/engine.js'

import {
  galaxyDensity,
  galaxyScreenX,
  galacticStarCount,
  paintMilkyWay
} from '../src/planet-art/celestial-galaxy.js'

function render(angle, intensity = 0.8) {
  const buffer = new Buf(640, 360)

  paintMilkyWay(buffer, angle, {
    intensity
  })

  return buffer
}

test('galaxy contains 4200 persistent stars', () => {
  assert.equal(galacticStarCount(), 4200)
})

test('galactic density wraps seamlessly', () => {
  for (let y = 0; y <= 1; y += 0.01) {
    assert.equal(
      galaxyDensity(0, y),
      galaxyDensity(1, y)
    )
  }
})

test('cosmic clouds have continuous boundaries', () => {
  for (let y = 0; y <= 1; y += 0.01) {
    assert.ok(
      Math.abs(
        galaxyDensity(0.99999, y) -
        galaxyDensity(0.00001, y)
      ) < 0.01
    )
  }
})

test('complete galaxy wraps at 360 degrees', () => {
  assert.deepEqual(
    render(0).d,
    render(360).d
  )
})

test('galactic artwork is deterministic', () => {
  assert.deepEqual(
    render(135).d,
    render(135).d
  )
})

test('galaxy moves continuously during exploration', () => {
  const before = galaxyScreenX(0.3, 45, 640)
  const after = galaxyScreenX(0.3, 45.01, 640)

  assert.ok(Math.abs(after - before) < 1)
})

test('galactic clouds contain varying densities', () => {
  const densities = []

  for (let y = 0; y <= 1; y += 0.01) {
    densities.push(galaxyDensity(0.25, y))
  }

  assert.ok(
    Math.max(...densities) -
    Math.min(...densities) > 0.2
  )
})

test('Milky Way produces visible artwork', () => {
  assert.ok(
    render(135).d.some(pixel => pixel !== T)
  )
})

test('galactic intensity can be reduced', () => {
  const bright = render(135, 1)
  const dim = render(135, 0.25)

  assert.ok(
    bright.d.filter(p => p !== T).length >
    dim.d.filter(p => p !== T).length
  )
})

test('galaxy preserves the indexed colour palette', () => {
  for (const angle of [45, 135, 225, 315]) {
    assert.ok(
      render(angle).d.every(
        colour => colour === T || colour < PAL.length
      )
    )
  }
})
