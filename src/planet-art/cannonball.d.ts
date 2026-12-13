export const CANNONBALL_ENTRY_DURATION: number
export const CANNONBALL_DIVE_DURATION: number
export const CANNONBALL_RISE_DURATION: number
export const CANNONBALL_MAX_DEPTH: number
export const CANNONBALL_DURATION: number

export interface CannonballState {
  phase: 'impact' | 'diving' | 'resurfacing' | 'swimming'
  depth: number
  tuck: number
  rotation: number
  resistance: number
  finished: boolean
}

export function cannonballState(
  elapsed: number,
  availableDepth?: number
): CannonballState

export function hasWaterContact(
  previousHeight: number,
  currentHeight: number,
  waterDepth: number,
  descending: boolean
): boolean
