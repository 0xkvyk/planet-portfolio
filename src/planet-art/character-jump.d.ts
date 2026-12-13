export const JUMP_DURATION: number
export const JUMP_HEIGHT: number

export function jumpHeight(elapsed: number): number
export function jumpFinished(elapsed: number): boolean
export function isSwimmingAngle(degrees: number): boolean


export function airborneHeight(elapsed: number): number
export function waterSurfaceOffset(degrees: number): number
