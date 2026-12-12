import { Buf, N } from './engine.js'

export const CANOPY_LIFETIME = 3000

export function landedCanopySprite(age) {
  const b = new Buf(38, 12)

  // The fabric settles during the first 450 milliseconds.
  const settling = Math.max(
    0, 1 - age / 450
  )

  const raised = Math.round(settling * 3)

  // Shadow beneath the collapsed fabric.
  b.ell(19, 10, 17, 2, N.shadow)

  // Rear folds of the amber canopy.
  b.poly([
    [2, 9],
    [6, 5 - raised],
    [12, 7],
    [18, 3 - raised],
    [25, 6],
    [31, 5],
    [36, 9]
  ], N.brick)

  // Main fabric folds.
  b.poly([
    [3, 9],
    [8, 6 - raised],
    [13, 8],
    [19, 5 - raised],
    [25, 8],
    [31, 6],
    [35, 9]
  ], N.fire)

  // Cream fabric panels matching the flying canopy.
  b.poly([
    [9, 7 - raised],
    [12, 7],
    [15, 9],
    [11, 9]
  ], N.core)

  b.poly([
    [24, 7],
    [27, 8],
    [29, 9],
    [25, 9]
  ], N.core)

  // Fabric highlights and creases.
  b.line(6, 6 - raised, 10, 7, N.flame)
  b.line(17, 5 - raised, 21, 7, N.flame)
  b.line(29, 6, 33, 8, N.tent)

  b.line(12, 8, 16, 9, N.wSh)
  b.line(22, 7, 24, 9, N.wSh)

  // Loose suspension lines lying on the ground.
  b.line(8, 9, 13, 11, N.rockL)
  b.line(17, 9, 21, 11, N.cloud)
  b.line(28, 9, 25, 11, N.rockL)

  // Detached harness buckle.
  b.rect(20, 10, 3, 2, N.earth)
  b.set(21, 10, N.star)

  return b
}
