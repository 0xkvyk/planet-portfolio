export const MAX_DIVE_CAMERA_OFFSET: number

export function createDiveCamera(): {
  update(
    seconds: number,
    depth: number,
    reduced?: boolean
  ): number

  snapshot(): {
    offset: number
    velocity: number
  }

  reset(): void
}
