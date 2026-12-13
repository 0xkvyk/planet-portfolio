import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'
import { iconicMountain } from '../src/planet-art/iconic-mountains.js'

for (const name of [
  'matterhorn',
  'everest',
  'kilimanjaro'
]) {
  test(`${name} has valid mountain artwork`, () => {
    const sprite = iconicMountain(name)

    assert.equal(
      sprite.d.length,
      sprite.w * sprite.h
    )

    assert.ok(
      sprite.d.every(pixel =>
        pixel === T || pixel < PAL.length
      )
    )

    assert.ok(sprite.d.some(pixel => pixel !== T))
  })
}

test('Everest is the dominant mountain', () => {
  const everest = iconicMountain('everest')

  assert.ok(
    everest.h > iconicMountain('matterhorn').h
  )

  assert.ok(
    everest.h > iconicMountain('kilimanjaro').h
  )
})

test('all three mountain silhouettes are distinct', () => {
  const designs = [
    'matterhorn',
    'everest',
    'kilimanjaro'
  ].map(name =>
    Buffer.from(iconicMountain(name).d).toString('base64')
  )

  assert.equal(new Set(designs).size, 3)
})

test('mountain animation cannot contaminate cached artwork', () => {
  const original = iconicMountain('everest')
  const expected = original.d.slice()

  // Simulate an animation modifying the mountain.
  original.d.fill(T)

  // A subsequent frame must receive clean artwork.
  const next = iconicMountain('everest')

  assert.notEqual(original, next)
  assert.notEqual(original.d, next.d)
  assert.deepEqual(next.d, expected)
})

test('consecutive mountain frames have independent buffers', () => {
  for (const name of [
    'matterhorn',
    'everest',
    'kilimanjaro'
  ]) {
    const first = iconicMountain(name)
    const second = iconicMountain(name)

    assert.notEqual(first.d, second.d)
    assert.deepEqual(first.d, second.d)
  }
})
