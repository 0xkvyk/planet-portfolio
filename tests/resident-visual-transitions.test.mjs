import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  Buf,
  PAL,
  T
} from '../src/planet-art/engine.js'

import {
  paintResidents
} from '../src/planet-art/wildlife.js'

const NOW = 100000

function resident(name = 'cat', angle = 45) {
  return {
    id: 1,
    name,
    angle,
    born: NOW - 10000,
    arrivingAt: null
  }
}

function render(animal, reduced = false, now = NOW) {
  const buffer = new Buf(640, 640)

  paintResidents(
    buffer,
    [animal],
    animal.angle * Math.PI / 180,
    320,
    400,
    262,
    now,
    reduced
  )

  return buffer
}

function visiblePixels(buffer) {
  return buffer.d.filter(pixel => pixel !== T).length
}

function departing(animal, progress, duration = 3000) {
  return {
    ...animal,
    departingAt: NOW - duration * progress,
    departureDuration: duration
  }
}

test('ordinary residents produce visible artwork', () => {
  assert.ok(visiblePixels(render(resident())) > 0)
})

test('departure begins with visible animal artwork', () => {
  const frame = render(departing(resident(), 0))

  assert.ok(visiblePixels(frame) > 0)
})

test('land animal dissolves progressively during departure', () => {
  const animal = resident()

  const early = render(departing(animal, 0))
  const middle = render(departing(animal, 0.5))
  const late = render(departing(animal, 0.9))

  assert.ok(visiblePixels(early) > visiblePixels(middle))
  assert.ok(visiblePixels(middle) > visiblePixels(late))
})

test('completed departures leave no animal pixels', () => {
  const frame = render(departing(resident(), 1))

  assert.equal(visiblePixels(frame), 0)
})

test('reduced motion removes departing animals immediately', () => {
  const frame = render(
    departing(resident(), 0),
    true
  )

  assert.equal(visiblePixels(frame), 0)
})

test('marine departure changes the rendered animal', () => {
  const animal = resident('orca', 226)

  const early = render(
    departing(animal, 0, 4000)
  )

  const later = render(
    departing(animal, 0.5, 4000)
  )

  assert.ok(visiblePixels(early) > 0)
  assert.notDeepEqual(early.d, later.d)
})

test('flying departure changes the rendered animal', () => {
  const animal = resident('pigeon', 45)

  const early = render(
    departing(animal, 0, 4000)
  )

  const later = render(
    departing(animal, 0.5, 4000)
  )

  assert.ok(visiblePixels(early) > 0)
  assert.notDeepEqual(early.d, later.d)
})

test('new arrival produces a different frame from a settled resident', () => {
  const animal = resident()

  const arriving = render({
    ...animal,
    arrivingAt: NOW
  })

  const settled = render(animal)

  assert.ok(visiblePixels(arriving) > 0)
  assert.notDeepEqual(arriving.d, settled.d)
})

test('reduced motion suppresses arrival displacement', () => {
  const animal = resident()

  const arriving = render({
    ...animal,
    arrivingAt: NOW
  }, true)

  const settled = render(animal, true)

  assert.deepEqual(arriving.d, settled.d)
})

test('transition rendering preserves valid palette indices', () => {
  const animals = [
    resident('cat', 45),
    resident('orca', 226),
    resident('pigeon', 45)
  ]

  for (const animal of animals) {
    for (const progress of [0, 0.25, 0.5, 0.75, 1]) {
      const frame = render(
        departing(animal, progress, 4000)
      )

      assert.ok(
        frame.d.every(
          pixel => pixel === T || pixel < PAL.length
        )
      )
    }
  }
})

test('visual transitions do not mutate resident records', () => {
  const animal = departing(resident(), 0.5)
  const original = structuredClone(animal)

  render(animal)

  assert.deepEqual(animal, original)
})
