export const MAX_DIVE_DEPTH: number
export const STROKE_DURATION: number
export const RECOVERY_DURATION: number

export interface CannonballMotionState {
  phase: string
  depth: number
  velocity: number
  horizontal: number
  horizontalVelocity: number
  maximumDepth: number
  elapsed: number
  phaseElapsed: number
  tuck: number
  rotation: number
  swimming: number
  stroke: number
  strokeCount: number
  deepestPoint: number
  impactStrength: number
  finished: boolean
}

export function swimmingThrust(phase: number): number

export function createCannonballMotion(options?: {
  impactVelocity?: number
  horizontalVelocity?: number
  availableDepth?: number
}): {
  update(seconds: number): CannonballMotionState
  snapshot(): CannonballMotionState
}
