export function normalizeAngle(angle: number): number

export function shortestDelta(
  current: number,
  target: number
): number

export function navigationStep(
  current: number,
  target: number,
  maxDistance: number
): {
  angle: number
  direction: number
  arrived: boolean
}
