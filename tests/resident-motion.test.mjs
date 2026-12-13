import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  Buf,
  T
} from '../src/planet-art/engine.js'

import {
  paintResidents,
  arrivalAngle,
  catalogue
} from '../src/planet-art/wildlife.js'

const NOW = 100000

const animals = [
  'phoenix',
  'dragon',
  'pigeon',
  'cat',
  'dog',
  'kangaroo',
  'orca',
  'octopus',
  'bee',
  'butterfly'
]

for (const name of animals) {
  test(`${name} continues moving in reduced-motion mode`, () => {
    const row = catalogue.find(entry => entry[0] === name)

    assert.ok(row)

    const angle = arrivalAngle(row, 45)

    const resident = {
      id: 1,
      name,
      angle,
      born: NOW - 800,
      arrivingAt: null
    }

    const frames = new Set()

    for (let i = 0; i < 12; i++) {
      const buffer = new Buf(640, 640)

      paintResidents(
        buffer,
        [resident],
        angle * Math.PI / 180,
        320,
        400,
        262,
        NOW + i * 250,
        true
      )

      if (buffer.d.some(pixel => pixel !== T)) {
        frames.add(
          Buffer.from(buffer.d).toString('base64')
        )
      }
    }

    assert.ok(
      frames.size > 1,
      `${name} remains frozen in reduced-motion mode`
    )
  })
}
