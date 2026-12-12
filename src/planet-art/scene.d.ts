export const W: number
export const H: number
export function deg(degrees: number): number
import type { Resident } from './wildlife.js'
export function frame(angle: number, options?: { t?: number; swimHeadLeft?: boolean; residents?: Resident[]; now?: number; reduced?: boolean }): { d: Uint8Array }
