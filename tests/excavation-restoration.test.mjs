import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  backfillAmount,
  RESTORATION_DURATION
} from '../src/planet-art/excavation-restoration.js'

test('restoration starts with an open excavation', () => {
  assert.equal(backfillAmount(0), 0)
})

test('four shovel loads progressively fill the excavation', () => {
  assert.equal(backfillAmount(0.25), 0.25)
  assert.equal(backfillAmount(0.50), 0.50)
  assert.equal(backfillAmount(0.75), 0.75)
  assert.equal(backfillAmount(1), 1)
})

test('backfilling never reverses or overshoots', () => {
  let previous = 0

  for (let i = 0; i <= 1000; i++) {
    const current = backfillAmount(i / 1000)

    assert.ok(current >= previous)
    assert.ok(current <= 1)

    previous = current
  }
})

test('sand weathering lasts five seconds', () => {
  assert.equal(RESTORATION_DURATION, 5000)
})
