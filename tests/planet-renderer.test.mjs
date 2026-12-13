import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL } from '../src/planet-art/engine.js'
import { frame, deg, W, H } from '../src/planet-art/scene.js'

test('all four biomes render distinct frames using the planet palette', () => {
  const views = [
    ['City', 45],
    ['Alps', 138],
    ['Ocean', 226],
    ['Desert', 318],
  ]
  const rendered = []

  for (const [name, angle] of views) {
    const pixels = frame(deg(angle), { t: 0 }).d

    assert.equal(pixels.length, W * (H + 120), `${name}: incorrect frame size`)
    assert.ok(pixels.every(pixel => pixel < PAL.length),
      `${name}: found a pixel outside the palette`)
    assert.ok(new Set(pixels).size > 1, `${name}: frame is a single colour`)

    const snapshot = Buffer.from(pixels)
    for (const [previousName, previous] of rendered) {
      assert.ok(!snapshot.equals(previous),
        `${name}: frame matches ${previousName}`)
    }
    rendered.push([name, snapshot])
  }
})
