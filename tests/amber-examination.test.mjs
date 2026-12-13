import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PAL, T } from '../src/planet-art/engine.js'

import {
  amberExaminationSprite,
  cavernWalkPosition
} from '../src/planet-art/amber-examination.js'

import {
  CHAMBER
} from '../src/planet-art/amber-chamber.js'

test('amber examination uses consistent pixel artwork', () => {
  for (let i = 0; i <= 12; i++) {
    for (const writing of [false, true]) {
      const sprite = amberExaminationSprite(
        i / 12,
        writing
      )

      assert.equal(sprite.w, 24)
      assert.equal(sprite.h, 18)

      assert.ok(
        sprite.d.every(pixel =>
          pixel === T || pixel < PAL.length
        )
      )
    }
  }
})

test('the magnifying glass moves during examination', () => {
  assert.notDeepEqual(
    amberExaminationSprite(0).d,
    amberExaminationSprite(0.1).d
  )
})

test('the journal has its own artwork', () => {
  assert.notDeepEqual(
    amberExaminationSprite(0, false).d,
    amberExaminationSprite(0, true).d
  )
})

test('the character walks from the rope to the amber', () => {
  assert.equal(
    cavernWalkPosition(0).x,
    CHAMBER.entranceX
  )

  assert.equal(
    cavernWalkPosition(1).x,
    CHAMBER.amberX + 16
  )
})

test('the return journey reverses the walking route', () => {
  assert.equal(
    cavernWalkPosition(0, true).x,
    cavernWalkPosition(1).x
  )

  assert.equal(
    cavernWalkPosition(1, true).x,
    cavernWalkPosition(0).x
  )
})
