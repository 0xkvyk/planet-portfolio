import assert from 'node:assert/strict'
import { test } from 'node:test'

import { catalogue } from '../src/planet-art/wildlife.js'

import {
  animalBehaviours,
  getAnimalBehaviour
} from '../src/planet-art/animal-behaviour.js'

test('all animals have individual behaviour configurations', () => {
  assert.equal(Object.keys(animalBehaviours).length, 27)

  for (const [name] of catalogue) {
    assert.ok(animalBehaviours[name], `Missing behaviour for ${name}`)
  }

  assert.equal(
    new Set(Object.values(animalBehaviours).map(b => b.action)).size,
    27
  )
})

test('each animal performs its signature action over time', () => {
  for (const [name, habitat] of catalogue) {
    let seen = false

    for (let age = 3; age < 100; age += 0.1) {
      for (const wet of [false, true]) {
        const behaviour = getAnimalBehaviour(name, 7, age, wet)

        if (behaviour.active) {
          seen = true
          assert.ok(behaviour.progress >= 0)
          assert.ok(behaviour.progress <= 1)
          assert.ok(Number.isFinite(behaviour.strength))
        }
      }
    }

    assert.ok(seen, `${name} never performed its action`)
  }
})

test('reduced motion disables special actions', () => {
  for (const [name] of catalogue) {
    for (let age = 0; age < 60; age++) {
      assert.equal(
        getAnimalBehaviour(name, 1, age, false, true).active,
        false
      )
    }
  }
})

test('water-only and land-only actions respect their environment', () => {
  for (let age = 0; age < 100; age += 0.1) {
    assert.equal(
      getAnimalBehaviour('orca', 1, age, false).active,
      false
    )

    assert.equal(
      getAnimalBehaviour('penguin', 1, age, true).active,
      false
    )

    assert.equal(
      getAnimalBehaviour('octopus', 1, age, false).active,
      false
    )
  }
})
