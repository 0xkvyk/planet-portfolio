import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  catalogue
} from '../src/planet-art/wildlife.js'

import {
  createResidentTransitions,
  departureDuration
} from '../src/planet-art/resident-transitions.js'

function resident(id, name = 'cat') {
  return {
    id,
    name,
    angle: 25,
    born: 1000
  }
}

test('initial population does not replay historical arrivals', () => {
  const state = createResidentTransitions(catalogue)

  assert.deepEqual(
    state.update([resident(1)], 1000),
    []
  )

  assert.deepEqual(state.getDepartures(1000), [])
})

test('new residents are recognized as arrivals', () => {
  const state = createResidentTransitions(catalogue)

  state.update([resident(1)], 1000)

  const arrivals = state.update(
    [resident(1), resident(2)],
    2000
  )

  assert.equal(arrivals.length, 1)
  assert.equal(arrivals[0].id, 2)
})

test('removed residents enter the departure collection', () => {
  const state = createResidentTransitions(catalogue)

  state.update([resident(1)], 1000)
  state.update([], 2000)

  const departures = state.getDepartures(2000)

  assert.equal(departures.length, 1)
  assert.equal(departures[0].id, 1)
  assert.equal(departures[0].departingAt, 2000)
})

test('repeated synchronization does not duplicate departures', () => {
  const state = createResidentTransitions(catalogue)

  state.update([resident(1)], 1000)
  state.update([], 2000)
  state.update([], 2100)
  state.update([], 2200)

  assert.equal(state.getDepartures(2200).length, 1)
  assert.equal(
    state.getDepartures(2200)[0].departingAt,
    2000
  )
})

test('departure animations expire automatically', () => {
  const state = createResidentTransitions(catalogue)

  state.update([resident(1)], 1000)
  state.update([], 2000)

  assert.equal(state.getDepartures(4999).length, 1)
  assert.equal(state.getDepartures(5000).length, 0)
})

test('returning resident cancels its departure effect', () => {
  const state = createResidentTransitions(catalogue)

  state.update([resident(1)], 1000)
  state.update([], 2000)
  state.update([resident(1)], 2100)

  assert.equal(state.getDepartures(2100).length, 0)
})

test('marine and flying animals have longer departures', () => {
  assert.equal(departureDuration('water'), 4000)
  assert.equal(departureDuration('sky'), 4000)
  assert.equal(departureDuration('city'), 3000)
  assert.equal(departureDuration('alps'), 3000)
  assert.equal(departureDuration('desert'), 3000)
  assert.equal(departureDuration('shore'), 3000)
})

test('reduced motion removes temporary departure effects', () => {
  const state = createResidentTransitions(catalogue)

  state.update([resident(1)], 1000)
  state.update([], 2000)

  assert.deepEqual(
    state.getDepartures(2000, true),
    []
  )

  assert.deepEqual(
    state.getDepartures(2100),
    []
  )
})

test('rolling replacement preserves the authoritative population', () => {
  const state = createResidentTransitions(catalogue)

  const initial = Array.from(
    { length: 20 },
    (_, index) => resident(index + 1)
  )

  state.update(initial, 1000)

  const updated = [
    ...initial.slice(1),
    resident(21, 'snow leopard')
  ]

  const arrivals = state.update(updated, 2000)
  const departures = state.getDepartures(2000)

  assert.equal(updated.length, 20)
  assert.equal(arrivals.length, 1)
  assert.equal(arrivals[0].id, 21)
  assert.equal(departures.length, 1)
  assert.equal(departures[0].id, 1)
})

test('temporary departure effects have a bounded collection', () => {
  const state = createResidentTransitions(catalogue)

  for (let id = 1; id <= 30; id++) {
    state.update([resident(id)], 1000 + id)
  }

  assert.ok(state.getDepartures(1100).length <= 20)
})

test('existing residents do not replay historical arrivals', () => {
  const state = createResidentTransitions(catalogue)
  const residents = [resident(1)]

  state.update(residents, 1000)

  const rendered =
    state.getRenderableResidents(residents, 1000)

  assert.equal(rendered[0].arrivingAt, null)
})

test('newly synchronized residents receive an arrival timestamp', () => {
  const state = createResidentTransitions(catalogue)

  state.update([], 1000)

  const residents = [resident(1)]

  state.update(residents, 5000)

  const rendered =
    state.getRenderableResidents(residents, 5000)

  assert.equal(rendered[0].arrivingAt, 5000)
  assert.equal(rendered[0].born, 1000)
})

test('repeated synchronization does not restart arrivals', () => {
  const state = createResidentTransitions(catalogue)
  const residents = [resident(1)]

  state.update([], 1000)
  state.update(residents, 2000)
  state.update(residents, 2200)

  const rendered =
    state.getRenderableResidents(residents, 2300)

  assert.equal(rendered[0].arrivingAt, 2000)
})

test('arrival timestamps expire after 800 milliseconds', () => {
  const state = createResidentTransitions(catalogue)
  const residents = [resident(1)]

  state.update([], 1000)
  state.update(residents, 2000)

  assert.equal(
    state.getRenderableResidents(residents, 2799)[0].arrivingAt,
    2000
  )

  assert.equal(
    state.getRenderableResidents(residents, 2800)[0].arrivingAt,
    null
  )
})

test('arrival metadata does not mutate authoritative residents', () => {
  const state = createResidentTransitions(catalogue)
  const residents = [resident(1)]

  state.update([], 1000)
  state.update(residents, 2000)
  state.getRenderableResidents(residents, 2100)

  assert.equal(residents[0].born, 1000)

  assert.equal(
    Object.hasOwn(residents[0], 'arrivingAt'),
    false
  )
})

test('reduced motion suppresses arrival animations', () => {
  const state = createResidentTransitions(catalogue)
  const residents = [resident(1)]

  state.update([], 1000)
  state.update(residents, 2000)

  const rendered =
    state.getRenderableResidents(residents, 2100, true)

  assert.equal(rendered[0].arrivingAt, null)
})
