export interface Meteor {
  x: number
  y: number
  dx: number
  dy: number
  length: number
  brightness: number
}

export function meteorState(
  time: number,
  width: number,
  height: number
): Meteor | null

export function celestialPixel(
  x: number,
  y: number,
  colour: readonly number[],
  meteor: Meteor | null
): number[]
